import { useEffect, useRef } from 'react';
import styled from '@emotion/styled';
import { Table } from '@@types/index';
import useHorizontalWheelScroll from '@hooks/common/useHorizontalWheelScroll';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import UnplacedNumberChip from './UnplacedNumberChip';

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

interface UnplacedNumberListProps {
  tables: Table[];
  nextTableId: number | undefined;
  onSelectNext: (tableNumber: number) => void;
}

function UnplacedNumberList({ tables, nextTableId, onSelectNext }: UnplacedNumberListProps) {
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

  return (
    <Container ref={listRef}>
      {tables.map((table) => (
        <ChipSlot key={table.id} ref={table.id === nextTableId ? nextChipRef : undefined}>
          <UnplacedNumberChip table={table} isNext={table.id === nextTableId} onSelect={onSelectNext} />
        </ChipSlot>
      ))}
    </Container>
  );
}

export default UnplacedNumberList;
