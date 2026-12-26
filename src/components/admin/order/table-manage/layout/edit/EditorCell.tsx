import styled from '@emotion/styled';
import { Table, TablePosition } from '@@types/index';
import { Color } from '@resources/colors';
import { TABLE_PLACEMENT_MODE, TablePlacementMode } from '@utils/tablePlacement';
import DraggableTable from './DraggableTable';
import LayoutGridCell from './LayoutGridCell';
import PlacedTableCard from './PlacedTableCard';

const CONFLICT_OUTLINE_PX = 2;
const CONFLICT_OUTLINE_OFFSET_PX = 2;

const PlacedSlot = styled.div<{ isConflicted: boolean }>`
  width: 100%;
  height: 100%;
  border-radius: 8px;
  outline: ${({ isConflicted }) => (isConflicted ? `${CONFLICT_OUTLINE_PX}px solid ${Color.RED}` : 'none')};
  outline-offset: ${CONFLICT_OUTLINE_OFFSET_PX}px;
`;

interface EditorCellProps {
  position: TablePosition;
  table: Table | undefined;
  mode: TablePlacementMode;
  isDragging: boolean;
  isConflicted: boolean;
  isTappable: boolean;
  previewTableNumber: number | undefined;
}

function EditorCell({ position, table, mode, isDragging, isConflicted, isTappable, previewTableNumber }: EditorCellProps) {
  if (!table) {
    return (
      <LayoutGridCell
        x={position.x}
        y={position.y}
        isDragging={isDragging}
        isConflicted={isConflicted}
        isTappable={isTappable}
        previewTableNumber={previewTableNumber}
      />
    );
  }

  const card = <PlacedTableCard tableNumber={table.tableNumber} />;

  return (
    <PlacedSlot isConflicted={isConflicted}>
      {mode === TABLE_PLACEMENT_MODE.TAP && card}
      {mode === TABLE_PLACEMENT_MODE.DRAG && <DraggableTable table={table}>{card}</DraggableTable>}
    </PlacedSlot>
  );
}

export default EditorCell;
