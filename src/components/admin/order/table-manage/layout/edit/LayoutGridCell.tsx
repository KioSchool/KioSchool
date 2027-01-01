import styled from '@emotion/styled';
import { useDroppable } from '@dnd-kit/core';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import { getCellDragId } from '@utils/tableDragId';

interface SlotProps {
  isHighlighted: boolean;
  isDragging: boolean;
  isConflicted: boolean;
  isTappable: boolean;
}

function getSlotBackground({ isHighlighted, isDragging, isConflicted }: SlotProps) {
  if (isHighlighted) return Color.KIO_ORANGE_ICON_BG;
  if (isConflicted) return Color.LIGHT_RED;
  if (isDragging) return Color.KIO_ORANGE_FAINT;
  return Color.WHITE;
}

function getSlotBorderColor({ isHighlighted, isConflicted }: SlotProps) {
  if (isHighlighted) return Color.KIO_ORANGE;
  if (isConflicted) return Color.RED;
  return 'transparent';
}

const Slot = styled.div<SlotProps>`
  width: 100%;
  height: 100%;
  border: 2px solid ${getSlotBorderColor};
  border-radius: 8px;
  background-color: ${getSlotBackground};
  box-sizing: border-box;
  color: ${Color.KIO_ORANGE_DARK};
  font-size: 16px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  cursor: ${({ isTappable }) => (isTappable ? 'pointer' : 'default')};
  transition: background-color 0.12s ease-in-out, border-color 0.12s ease-in-out;
  ${rowFlex({ justify: 'center', align: 'center' })};
`;

interface LayoutGridCellProps {
  x: number;
  y: number;
  isDragging: boolean;
  isConflicted: boolean;
  isTappable?: boolean;
  previewTableNumber?: number;
}

function LayoutGridCell({ x, y, isDragging, isConflicted, isTappable = false, previewTableNumber }: LayoutGridCellProps) {
  const { setNodeRef, isOver } = useDroppable({ id: getCellDragId({ x, y }) });

  return (
    <Slot
      ref={setNodeRef}
      isHighlighted={isOver || previewTableNumber !== undefined}
      isDragging={isDragging}
      isConflicted={isConflicted}
      isTappable={isTappable}
    >
      {previewTableNumber}
    </Slot>
  );
}

export default LayoutGridCell;
