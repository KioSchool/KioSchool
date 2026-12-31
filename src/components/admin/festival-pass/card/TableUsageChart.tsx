import styled from '@emotion/styled';
import type { TableUsage } from '@@types/festivalPass';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { formatAxisClock } from '@utils/festivalPassTime';

const PERCENT = 100;
// 이보다 많으면 '10시 반' 같은 글자가 겹쳐서 정각만 적는다
const MAX_LABELED_SLOTS = 17;

const Container = styled.div`
  flex: 1;
  min-width: 0;
  gap: 10px;
  ${rowFlex({ align: 'stretch' })}
`;

const Column = styled.div`
  flex: 1;
  min-width: 0;
  gap: 6px;
  font-size: 14px;
  ${colFlex({ align: 'center' })}
`;

const Count = styled.span<{ isHighlighted: boolean }>`
  color: ${({ isHighlighted }) => (isHighlighted ? FestivalPassColor.ACCENT_TEXT : FestivalPassColor.SUB_TEXT)};
  font-weight: ${({ isHighlighted }) => (isHighlighted ? 700 : 400)};
`;

const Track = styled.div<{ height: number }>`
  width: 100%;
  height: ${({ height }) => height}px;
  overflow: hidden;
  border-radius: 6px;
  background: ${FestivalPassColor.BAR_TRACK};
  ${colFlex({ justify: 'flex-end' })}
`;

const Bar = styled.div<{ heightPercent: number; isHighlighted: boolean }>`
  height: ${({ heightPercent }) => heightPercent}%;
  background: ${({ isHighlighted }) => (isHighlighted ? Color.KIO_ORANGE : FestivalPassColor.BAR)};
`;

const AxisLabel = styled.span`
  min-height: 20px;
  color: ${FestivalPassColor.CAPTION};
  font-size: 13px;
  white-space: nowrap;
`;

interface TableUsageChartProps {
  slots: TableUsage['slots'];
  tableCount: number;
  height: number;
  isHighlighted: (slot: TableUsage['slots'][number]) => boolean;
}

function TableUsageChart({ slots, tableCount, height, isHighlighted }: TableUsageChartProps) {
  const getAxisLabel = (startAt: string): string => {
    const label = formatAxisClock(startAt);
    return slots.length > MAX_LABELED_SLOTS && label.includes(' ') ? '' : label;
  };

  return (
    <Container>
      {slots.map((slot) => (
        <Column key={slot.startAt}>
          <Count isHighlighted={isHighlighted(slot)}>{slot.usedTables}</Count>
          <Track height={height}>
            <Bar heightPercent={Math.min(PERCENT, (slot.usedTables / tableCount) * PERCENT)} isHighlighted={isHighlighted(slot)} />
          </Track>
          <AxisLabel>{getAxisLabel(slot.startAt)}</AxisLabel>
        </Column>
      ))}
    </Container>
  );
}

export default TableUsageChart;
