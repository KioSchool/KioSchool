import { useEffect, useRef, useState } from 'react';
import styled from '@emotion/styled';
import { pointerWithin, DndContext, DragEndEvent, DragOverlay, DragStartEvent, MouseSensor, TouchSensor, useSensor, useSensors } from '@dnd-kit/core';
import { Table, TablePosition } from '@@types/index';
import { Color } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import {
  DRAG_ACTIVATION_DISTANCE_PX,
  TABLE_GRID_CELL_PX,
  TABLE_GRID_GAP_PX,
  TABLE_GRID_PADDING_PX,
  TABLE_VIEW_HEIGHT_PX,
  TOUCH_DRAG_DELAY_MS,
  TOUCH_DRAG_TOLERANCE_PX,
  TRAY_DROPPABLE_ID,
} from '@constants/layout';
import useConfirm from '@hooks/useConfirm';
import useTableLayoutDraft from '@hooks/admin/useTableLayoutDraft';
import { TablePositionUpdate } from '@hooks/admin/useAdminTableLayout';
import TableLayoutCanvas from '@components/admin/order/table-manage/layout/TableLayoutCanvas';
import TableLayoutCard from '@components/admin/order/table-manage/layout/TableLayoutCard';
import UnplacedTableTray from './UnplacedTableTray';
import DraggableTableCard from './DraggableTableCard';
import LayoutGridCell from './LayoutGridCell';
import EditorToolbar from './EditorToolbar';

const CONFLICT_OUTLINE_PX = 2;
const CONFLICT_OUTLINE_OFFSET_PX = 2;
const HALF = 2;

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
`;

const OverlayCard = styled.div`
  width: ${TABLE_GRID_CELL_PX}px;
  height: ${TABLE_GRID_CELL_PX}px;
`;

const ConflictedCard = styled.div`
  width: 100%;
  height: 100%;
  border-radius: 10px;
  outline: ${CONFLICT_OUTLINE_PX}px solid ${Color.RED};
  outline-offset: ${CONFLICT_OUTLINE_OFFSET_PX}px;
`;

function parseTableId(id: string | number): number | null {
  const matched = String(id).match(/^table-(\d+)$/);
  return matched ? Number(matched[1]) : null;
}

function parseCellId(id: string | number): TablePosition | null {
  const matched = String(id).match(/^cell-(\d+)-(\d+)$/);
  return matched ? { x: Number(matched[1]), y: Number(matched[2]) } : null;
}

function scrollToPlacedCenter(box: HTMLDivElement | null, positions: TablePosition[]) {
  if (!box || positions.length === 0) return;

  const xs = positions.map((position) => position.x);
  const ys = positions.map((position) => position.y);
  const centerX = (Math.min(...xs) + Math.max(...xs) + 1) / HALF;
  const centerY = (Math.min(...ys) + Math.max(...ys) + 1) / HALF;
  const step = TABLE_GRID_CELL_PX + TABLE_GRID_GAP_PX;

  box.scrollLeft = Math.max(0, TABLE_GRID_PADDING_PX + centerX * step - box.clientWidth / HALF);
  box.scrollTop = Math.max(0, TABLE_GRID_PADDING_PX + centerY * step - box.clientHeight / HALF);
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
 * - 트레이(미배치) ↔ 캔버스(빈 칸)로만 드래그한다. 점유된 칸에는 놓을 수 없다.
 * - 저장 전까지 서버에는 아무것도 반영되지 않는다. 나가기는 미저장 변경이 있으면 확인을 받는다.
 * - 저장이 409(칸 충돌)로 실패하면 서버가 알려준 항목의 칸을 표시하고 드래프트는 유지한다.
 */
function TableLayoutEditor({ tables, onExit, onSave, onPositionChange, isSaving, conflictedPosition, needsLayoutOnboarding }: TableLayoutEditorProps) {
  const { positionOf, place, resetAll, changes, isDirty } = useTableLayoutDraft(tables);
  const [activeTableId, setActiveTableId] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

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

  // 온보딩은 1개만 배치해도 완료된다 — 놓기 전엔 첫 미배치 테이블을, 놓은 뒤엔 저장 버튼을 유도한다
  const hasPlacedTable = placedTables.length > 0;
  const shouldHighlightTable = needsLayoutOnboarding && !hasPlacedTable && activeTableId === null;
  const highlightTableId = shouldHighlightTable ? unplacedTables[0]?.id : undefined;
  const highlightSave = needsLayoutOnboarding && hasPlacedTable && isDirty;

  const tableByCell = new Map(
    placedTables.map((table) => {
      const position = positionOf(table)!;
      return [`${position.x}-${position.y}`, table];
    }),
  );

  const isConflictedCell = (x: number, y: number) => conflictedPosition !== null && conflictedPosition.x === x && conflictedPosition.y === y;

  const handleDragStart = (event: DragStartEvent) => {
    setActiveTableId(parseTableId(event.active.id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveTableId(null);

    const { active, over } = event;
    if (!over) return;

    const tableId = parseTableId(active.id);
    if (tableId === null) return;

    if (over.id === TRAY_DROPPABLE_ID) {
      place(tableId, null);
      onPositionChange();
      return;
    }

    const position = parseCellId(over.id);
    if (!position) return;

    place(tableId, position);
    onPositionChange();
  };

  const handleSave = () => {
    onSave(changes);
  };

  const handleResetAll = () => {
    resetAll();
    onPositionChange();
  };

  const handleExit = async () => {
    if (isDirty && !(await confirmExit())) return;
    onExit();
  };

  const renderCell = (x: number, y: number) => {
    const table = tableByCell.get(`${x}-${y}`);

    if (table) {
      if (!isConflictedCell(x, y)) return <DraggableTableCard table={table} />;

      return (
        <ConflictedCard>
          <DraggableTableCard table={table} />
        </ConflictedCard>
      );
    }

    return <LayoutGridCell x={x} y={y} isDragging={activeTableId !== null} isConflicted={isConflictedCell(x, y)} />;
  };

  return (
    <Frame>
      <EditorToolbar changeCount={changes.length} isSaving={isSaving} highlightSave={highlightSave} onSave={handleSave} onExit={handleExit} />
      <DndContext sensors={sensors} collisionDetection={pointerWithin} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <Container isSaving={isSaving}>
          <UnplacedTableTray tables={unplacedTables} highlightTableId={highlightTableId} onResetAll={handleResetAll} />
          <CanvasArea>
            <TableLayoutCanvas renderCell={renderCell} scrollRef={scrollRef} />
          </CanvasArea>
        </Container>
        <DragOverlay>
          {activeTable && (
            <OverlayCard>
              <TableLayoutCard table={activeTable} showHandle />
            </OverlayCard>
          )}
        </DragOverlay>
      </DndContext>
      <ExitConfirmModal />
    </Frame>
  );
}

export default TableLayoutEditor;
