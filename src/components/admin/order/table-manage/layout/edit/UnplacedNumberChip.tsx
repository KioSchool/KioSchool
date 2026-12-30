import styled from '@emotion/styled';
import { useDraggable } from '@dnd-kit/core';
import { Table } from '@@types/index';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import { getTableDragId } from '@utils/tableDragId';

const DRAGGING_OPACITY = 0.4;

const Chip = styled.button<{ isNext: boolean; isDragging: boolean }>`
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  padding: 0;
  border: 1px solid ${({ isNext }) => (isNext ? Color.KIO_ORANGE : Color.BORDER_GREY)};
  border-radius: 10px;
  background-color: ${({ isNext }) => (isNext ? Color.KIO_ORANGE : Color.WHITE)};
  color: ${({ isNext }) => (isNext ? Color.WHITE : Color.GREY)};
  opacity: ${({ isDragging }) => (isDragging ? DRAGGING_OPACITY : 1)};
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  cursor: grab;
  touch-action: manipulation;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  ${rowFlex({ justify: 'center', align: 'center' })};

  &:active {
    cursor: grabbing;
  }
`;

interface UnplacedNumberChipProps {
  table: Table;
  isNext: boolean;
  onSelect: (tableNumber: number) => void;
}

function UnplacedNumberChip({ table, isNext, onSelect }: UnplacedNumberChipProps) {
  const { listeners, setNodeRef, isDragging } = useDraggable({ id: getTableDragId(table.id) });

  return (
    <Chip
      ref={setNodeRef}
      type="button"
      isNext={isNext}
      isDragging={isDragging}
      aria-pressed={isNext}
      aria-label={`${table.tableNumber}번부터 놓기`}
      onClick={() => onSelect(table.tableNumber)}
      {...listeners}
    >
      {table.tableNumber}
    </Chip>
  );
}

export default UnplacedNumberChip;
