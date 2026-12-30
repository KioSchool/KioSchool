import styled from '@emotion/styled';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { addHalfHour, formatAxisClock, formatClock, formatClockRange } from '@utils/festivalPassTime';
import { BusiestHour, SalesSlot } from '@utils/soldOut';

const MAX_BAR_HEIGHT = 104;
const HALF_LABEL = '반';

const Container = styled.div`
  position: relative;
  min-height: 160px;
  gap: 5px;
  ${rowFlex({ align: 'flex-end' })}
`;

const Column = styled.div`
  flex: 1;
  min-width: 0;
  gap: 4px;
  color: ${FestivalPassColor.CAPTION};
  font-size: 12px;
  white-space: nowrap;
  ${colFlex({ align: 'center' })}
`;

const Count = styled.span<{ isBusy: boolean }>`
  color: ${({ isBusy }) => (isBusy ? FestivalPassColor.ACCENT_TEXT : FestivalPassColor.CAPTION)};
  font-weight: ${({ isBusy }) => (isBusy ? 700 : 400)};
`;

const SoldBar = styled.div<{ height: number; isBusy: boolean }>`
  width: 100%;
  height: ${({ height }) => height}px;
  border-radius: 4px;
  background: ${({ isBusy }) => (isBusy ? Color.KIO_ORANGE : FestivalPassColor.BAR)};
`;

const MissedBar = styled.div<{ height: number }>`
  width: 100%;
  height: ${({ height }) => height}px;
  box-sizing: border-box;
  border: 1.5px dashed ${Color.KIO_ORANGE};
  border-radius: 4px;
`;

const SoldOutLabel = styled.strong`
  position: absolute;
  top: 0;
  right: 0;
  color: ${FestivalPassColor.ACCENT_TEXT};
  font-size: 12px;
`;

interface SoldOutChartProps {
  slots: SalesSlot[];
  busiestHour: BusiestHour | null;
  soldOutAt: string;
}

function SoldOutChart({ slots, busiestHour, soldOutAt }: SoldOutChartProps) {
  const maxQuantity = Math.max(1, ...slots.map(({ soldQuantity, missedQuantity }) => soldQuantity + missedQuantity));
  const toHeight = (quantity: number) => (quantity / maxQuantity) * MAX_BAR_HEIGHT;
  const isBusy = (index: number) => busiestHour !== null && (index === busiestHour.startIndex || index === busiestHour.startIndex + 1);
  const toAxisLabel = (startAt: string) => {
    const label = formatAxisClock(startAt);
    return label.endsWith(HALF_LABEL) ? HALF_LABEL : label;
  };

  return (
    <Container>
      <SoldOutLabel>{formatClock(soldOutAt)} 품절</SoldOutLabel>
      {slots.map(({ startAt, soldQuantity, missedQuantity }, index) => (
        <Column key={startAt} title={`${formatClockRange(startAt, addHalfHour(startAt))} ${soldQuantity}개 판매`}>
          <Count isBusy={isBusy(index)}>{soldQuantity > 0 && soldQuantity}</Count>
          {missedQuantity > 0 && <MissedBar height={toHeight(missedQuantity)} />}
          {soldQuantity > 0 && <SoldBar height={toHeight(soldQuantity)} isBusy={isBusy(index)} />}
          {toAxisLabel(startAt)}
        </Column>
      ))}
    </Container>
  );
}

export default SoldOutChart;
