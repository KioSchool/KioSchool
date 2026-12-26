import styled from '@emotion/styled';
import { Table, TablePosition } from '@@types/index';
import { Color } from '@resources/colors';
import DraggableTable from '@components/admin/order/table-manage/layout/edit/DraggableTable';
import LayoutGridCell from '@components/admin/order/table-manage/layout/edit/LayoutGridCell';
import PlacedTableCard from '@components/admin/order/table-manage/layout/edit/PlacedTableCard';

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
  isDragging: boolean;
  isConflicted: boolean;
  isTappable: boolean;
  previewTableNumber: number | undefined;
}

function EditorCell({ position, table, isDragging, isConflicted, isTappable, previewTableNumber }: EditorCellProps) {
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

  return (
    <PlacedSlot isConflicted={isConflicted}>
      <DraggableTable table={table}>
        <PlacedTableCard tableNumber={table.tableNumber} />
      </DraggableTable>
    </PlacedSlot>
  );
}

export default EditorCell;
