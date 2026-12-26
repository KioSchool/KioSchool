import { useEffect, useRef } from 'react';
import styled from '@emotion/styled';
import { Table } from '@@types/index';
import useHorizontalWheelScroll from '@hooks/common/useHorizontalWheelScroll';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import { TABLE_PLACEMENT_MODE, TablePlacementMode } from '@utils/tablePlacement';
import DraggableTable from './DraggableTable';

const CHIP_SIZE_PX = 36;
const FADE_WIDTH_PX = 40;

const Container = styled.div`
  flex: 1;
  min-width: 0;
  padding-right: ${FADE_WIDTH_PX}px;
  overflow-x: auto;
  scrollbar-width: none;
  mask-image: linear-gradient(to right, ${Color.BLACK} calc(100% - ${FADE_WIDTH_PX}px), transparent);
  gap: 8px;
  ${rowFlex({ align: 'center' })};
`;

const ChipSlot = styled.div`
  width: ${CHIP_SIZE_PX}px;
  height: ${CHIP_SIZE_PX}px;
  flex-shrink: 0;
`;

const Chip = styled.button<{ isNext: boolean }>`
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  padding: 0;
  border: 1px solid ${({ isNext }) => (isNext ? Color.KIO_ORANGE : Color.BORDER_GREY)};
  border-radius: 10px;
  background-color: ${({ isNext }) => (isNext ? Color.KIO_ORANGE : Color.WHITE)};
  color: ${({ isNext }) => (isNext ? Color.WHITE : Color.GREY)};
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  cursor: inherit;
  ${rowFlex({ justify: 'center', align: 'center' })};
`;

const TappableChip = styled(Chip)`
  cursor: pointer;
`;

interface UnplacedNumberListProps {
  tables: Table[];
  mode: TablePlacementMode;
  nextTableId: number | undefined;
  onSelectNext: (tableNumber: number) => void;
}

function UnplacedNumberList({ tables, mode, nextTableId, onSelectNext }: UnplacedNumberListProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const nextChipRef = useRef<HTMLDivElement>(null);

  useHorizontalWheelScroll(listRef);

  useEffect(() => {
    if (!listRef.current || !nextChipRef.current) return;

    const list = listRef.current.getBoundingClientRect();
    const chip = nextChipRef.current.getBoundingClientRect();
    const hiddenLeft = Math.min(0, chip.left - list.left);
    const hiddenRight = Math.max(0, chip.right - (list.right - FADE_WIDTH_PX));

    listRef.current.scrollLeft += hiddenLeft + hiddenRight;
  }, [nextTableId]);

  const renderChip = (table: Table) => {
    if (mode === TABLE_PLACEMENT_MODE.DRAG) {
      return (
        <DraggableTable table={table}>
          <Chip as="div" isNext={false}>
            {table.tableNumber}
          </Chip>
        </DraggableTable>
      );
    }

    const isNext = table.id === nextTableId;

    return (
      <TappableChip
        type="button"
        isNext={isNext}
        aria-pressed={isNext}
        aria-label={`${table.tableNumber}번부터 놓기`}
        onClick={() => onSelectNext(table.tableNumber)}
      >
        {table.tableNumber}
      </TappableChip>
    );
  };

  return (
    <Container ref={listRef}>
      {tables.map((table) => (
        <ChipSlot key={table.id} ref={table.id === nextTableId ? nextChipRef : undefined}>
          {renderChip(table)}
        </ChipSlot>
      ))}
    </Container>
  );
}

export default UnplacedNumberList;
