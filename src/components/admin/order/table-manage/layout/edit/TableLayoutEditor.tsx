import { useEffect, useRef, useState } from 'react';
import styled from '@emotion/styled';
import { pointerWithin, DndContext, DragEndEvent, DragOverlay, DragStartEvent, MouseSensor, TouchSensor, useSensor, useSensors } from '@dnd-kit/core';
import { Table, TablePosition } from '@@types/index';
import { colFlex } from '@styles/flexStyles';
import {
  DRAG_ACTIVATION_DISTANCE_PX,
  TABLE_EDIT_CELL_PX,
  TABLE_GRID_PADDING_PX,
  TABLE_VIEW_HEIGHT_PX,
  TOUCH_DRAG_DELAY_MS,
  TOUCH_DRAG_TOLERANCE_PX,
  TRAY_DROPPABLE_ID,
} from '@constants/layout';
import useConfirm from '@hooks/useConfirm';
import useUndoShortcut from '@hooks/common/useUndoShortcut';
import useTableLayoutDraft from '@hooks/admin/useTableLayoutDraft';
import useTableTapPlacement from '@hooks/admin/useTableTapPlacement';
import { TablePositionUpdate } from '@hooks/admin/useAdminTableLayout';
import OnboardingActionHighlight from '@components/admin/order/table-manage/common/OnboardingActionHighlight';
import TableLayoutCanvas from '@components/admin/order/table-manage/layout/TableLayoutCanvas';
import { ONBOARDING_GUIDE_LABEL } from '@components/admin/workspace/onboarding/onboardingData';
import {
  getPlacementQueue,
  isSamePosition,
  TABLE_EDIT_STEP_PX,
  TABLE_PLACEMENT_MODE,
  TablePlacement,
  TablePlacementMode,
  toCellKey,
} from '@utils/tablePlacement';
import { parseCellDragId, parseTableDragId } from '@utils/tableDragId';
import UnplacedTableTray from './UnplacedTableTray';
import PlacedTableCard from './PlacedTableCard';
import EditorCell from './EditorCell';
import EditorToolbar from './EditorToolbar';

const CELL_RADIUS_PX = 8;
const HALF = 2;
const GUIDED_CELL: TablePosition = { x: 0, y: 0 };

const Frame = styled.div`
  width: 100%;
  min-width: 0;
  height: ${TABLE_VIEW_HEIGHT_PX}px;
  ${colFlex()};
`;

const SAVING_OPACITY = 0.6;

const Container = styled.div<{ isSaving: boolean }>`
  width: 100%;
  flex: 1;
  min-height: 0;
  gap: 12px;
  pointer-events: ${({ isSaving }) => (isSaving ? 'none' : 'auto')};
  opacity: ${({ isSaving }) => (isSaving ? SAVING_OPACITY : 1)};
  transition: opacity 0.15s ease-in-out;
  ${colFlex()};
`;

const CanvasArea = styled.div`
  width: 100%;
  flex: 1;
  min-height: 0;
  user-select: none;
  -webkit-user-select: none;
`;

const OverlayCard = styled.div`
  width: ${TABLE_EDIT_CELL_PX}px;
  height: ${TABLE_EDIT_CELL_PX}px;
  cursor: grabbing;
`;

const GuidedCell = styled(OnboardingActionHighlight)`
  width: 100%;
  height: 100%;
`;

function scrollToPlacedCenter(box: HTMLDivElement | null, positions: TablePosition[]) {
  if (!box || positions.length === 0) return;

  const xs = positions.map((position) => position.x);
  const ys = positions.map((position) => position.y);
  const centerX = (Math.min(...xs) + Math.max(...xs) + 1) / HALF;
  const centerY = (Math.min(...ys) + Math.max(...ys) + 1) / HALF;

  box.scrollLeft = Math.max(0, TABLE_GRID_PADDING_PX + centerX * TABLE_EDIT_STEP_PX - box.clientWidth / HALF);
  box.scrollTop = Math.max(0, TABLE_GRID_PADDING_PX + centerY * TABLE_EDIT_STEP_PX - box.clientHeight / HALF);
}

function getInitialMode(tables: Table[]) {
  const hasUnplacedTable = tables.some((table) => table.position == null);
  return hasUnplacedTable ? TABLE_PLACEMENT_MODE.TAP : TABLE_PLACEMENT_MODE.DRAG;
}

interface TableLayoutEditorProps {
  tables: Table[];
  onExit: () => void;
  onSave: (changes: TablePositionUpdate[]) => void;
  onPositionChange: () => void;
  isSaving: boolean;
  conflictedPosition: TablePosition | null;
  needsLayoutOnboarding: boolean;
}

/**
 * 배치 편집기. 서버 배치를 복사한 로컬 드래프트를 조작하고 저장 시 변경분만 벌크 PATCH로 보낸다.
 * - 눌러서 놓기는 빈 칸에 남은 번호를 순서대로 놓기만 하고, 놓은 테이블을 옮기는 것은 끌어서 놓기에서만 한다.
 * - 어느 쪽이든 점유된 칸에는 놓을 수 없다.
 * - 저장 전까지 서버에는 아무것도 반영되지 않는다. 나가기는 미저장 변경이 있으면 확인을 받는다.
 * - 저장이 409(칸 충돌)로 실패하면 서버가 알려준 항목의 칸을 표시하고 드래프트는 유지한다.
 */
function TableLayoutEditor({ tables, onExit, onSave, onPositionChange, isSaving, conflictedPosition, needsLayoutOnboarding }: TableLayoutEditorProps) {
  const { positionOf, move, placeInOrder, resetAll, undo, canUndo, modeBeforeReset, nextTableNumber, selectNextTable, changes, isDirty } =
    useTableLayoutDraft(tables);
  const [mode, setMode] = useState<TablePlacementMode>(() => getInitialMode(tables));
  const [activeTableId, setActiveTableId] = useState<number | null>(null);
  const [isConfirmingExit, setIsConfirmingExit] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const { ConfirmModal: ExitConfirmModal, confirm: confirmExit } = useConfirm({
    title: '편집 나가기',
    description: '저장하지 않은 변경이 있습니다. 나가시겠습니까?',
    okText: '저장 안 하고 나가기',
    cancelText: '계속 편집',
  });

  // 터치는 홀드로 리프트해야 캔버스 스크롤 제스처와 충돌하지 않는다
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: DRAG_ACTIVATION_DISTANCE_PX } }),
    useSensor(TouchSensor, { activationConstraint: { delay: TOUCH_DRAG_DELAY_MS, tolerance: TOUCH_DRAG_TOLERANCE_PX } }),
  );

  // 진입 시 1회만 — 편집 중 재중심화하면 드래그 위치를 잃는다
  useEffect(() => {
    const placedPositions = tables.filter((table) => table.position != null).map((table) => table.position!);
    scrollToPlacedCenter(scrollRef.current, placedPositions);
  }, []);

  const placedTables = tables.filter((table) => positionOf(table) !== null);
  const unplacedTables = tables.filter((table) => positionOf(table) === null);
  const activeTable = tables.find((table) => table.id === activeTableId) ?? null;

  const isTapMode = mode === TABLE_PLACEMENT_MODE.TAP;
  const placementQueue = getPlacementQueue(unplacedTables, nextTableNumber);

  const tableByCell = new Map(placedTables.map((table) => [toCellKey(positionOf(table)!), table]));

  const handlePlaceInOrder = (placements: TablePlacement[]) => {
    placeInOrder(placements);
    onPositionChange();
  };

  const { previewPlacements, isStroking, gridHandlers } = useTableTapPlacement({
    isEnabled: isTapMode,
    scrollRef,
    gridRef,
    queue: placementQueue,
    isOccupied: (position) => tableByCell.has(toCellKey(position)),
    onPlace: handlePlaceInOrder,
  });

  const previewNumberByCell = new Map(previewPlacements.map(({ table, position }) => [toCellKey(position), table.tableNumber]));

  // 온보딩은 1개만 배치해도 완료된다 — 놓기 전엔 첫 칸을, 놓은 뒤엔 저장 버튼을 유도한다
  const hasPlacedTable = placedTables.length > 0;
  const shouldGuideCell = needsLayoutOnboarding && !hasPlacedTable && isTapMode;
  const highlightSave = needsLayoutOnboarding && hasPlacedTable && isDirty;

  const handleDragStart = (event: DragStartEvent) => {
    setActiveTableId(parseTableDragId(event.active.id));
  };

  const handleDragCancel = () => {
    setActiveTableId(null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveTableId(null);

    const { active, over } = event;
    if (!over) return;

    const table = tables.find((item) => item.id === parseTableDragId(active.id));
    if (!table) return;

    if (over.id === TRAY_DROPPABLE_ID) {
      move(table, null);
      onPositionChange();
      return;
    }

    const position = parseCellDragId(over.id);
    if (!position) return;

    move(table, position);
    onPositionChange();
  };

  const handleSave = () => {
    onSave(changes);
  };

  const handleResetAll = () => {
    resetAll(mode);
    setMode(TABLE_PLACEMENT_MODE.TAP);
    onPositionChange();
  };

  const handleUndo = () => {
    undo();
    if (modeBeforeReset) setMode(modeBeforeReset);
    onPositionChange();
  };

  useUndoShortcut(handleUndo, !isSaving && !isConfirmingExit && !isStroking && activeTableId === null);

  const handleExit = async () => {
    if (!isDirty) {
      onExit();
      return;
    }

    setIsConfirmingExit(true);
    const isConfirmed = await confirmExit();
    setIsConfirmingExit(false);
    if (isConfirmed) onExit();
  };

  const renderCell = (x: number, y: number) => {
    const position = { x, y };
    const cellKey = toCellKey(position);
    const cell = (
      <EditorCell
        position={position}
        table={tableByCell.get(cellKey)}
        mode={mode}
        isDragging={activeTableId !== null}
        isConflicted={isSamePosition(conflictedPosition, position)}
        isTappable={isTapMode && unplacedTables.length > 0}
        previewTableNumber={previewNumberByCell.get(cellKey)}
      />
    );

    if (!isSamePosition(GUIDED_CELL, position)) return cell;

    return (
      <GuidedCell
        active={shouldGuideCell}
        showGuide={previewPlacements.length === 0}
        borderRadius={CELL_RADIUS_PX}
        guideLabel={ONBOARDING_GUIDE_LABEL.TABLE_LAYOUT}
        guidePlacement="right"
      >
        {cell}
      </GuidedCell>
    );
  };

  return (
    <Frame>
      <EditorToolbar
        mode={mode}
        hasUnplacedTable={unplacedTables.length > 0}
        changeCount={changes.length}
        isSaving={isSaving}
        highlightSave={highlightSave}
        onChangeMode={setMode}
        onSave={handleSave}
        onExit={handleExit}
      />
      <DndContext sensors={sensors} collisionDetection={pointerWithin} onDragStart={handleDragStart} onDragEnd={handleDragEnd} onDragCancel={handleDragCancel}>
        <Container isSaving={isSaving}>
          <UnplacedTableTray
            tables={unplacedTables}
            mode={mode}
            nextTableId={placementQueue[0]?.id}
            canUndo={canUndo}
            canReset={hasPlacedTable}
            onSelectNext={selectNextTable}
            onUndo={handleUndo}
            onResetAll={handleResetAll}
          />
          <CanvasArea>
            <TableLayoutCanvas renderCell={renderCell} cellPx={TABLE_EDIT_CELL_PX} scrollRef={scrollRef} gridRef={gridRef} gridHandlers={gridHandlers} />
          </CanvasArea>
        </Container>
        <DragOverlay>
          {activeTable && (
            <OverlayCard>
              <PlacedTableCard tableNumber={activeTable.tableNumber} isLifted />
            </OverlayCard>
          )}
        </DragOverlay>
      </DndContext>
      <ExitConfirmModal />
    </Frame>
  );
}

export default TableLayoutEditor;
