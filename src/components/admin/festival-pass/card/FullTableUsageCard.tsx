import styled from '@emotion/styled';
import type { TableUsage } from '@@types/festivalPass';
import { FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { formatMinutesToTime } from '@utils/formatDate';
import SectionCard from '@components/admin/festival-pass/common/SectionCard';
import TableUsageChart from './TableUsageChart';

const CHART_HEIGHT = 180;
const ROUNDING_MINUTES = 10;

const Stats = styled.dl`
  margin: 0;
  gap: 48px;
  ${rowFlex()}
`;

const Stat = styled.div`
  gap: 4px;
  ${colFlex()}
`;

const Label = styled.dt`
  color: ${FestivalPassColor.SUB_TEXT};
  font-size: 14px;
`;

const Value = styled.dd<{ isAccent?: boolean }>`
  margin: 0;
  color: ${({ isAccent }) => (isAccent ? FestivalPassColor.ACCENT_TEXT : FestivalPassColor.TEXT)};
  font-size: 28px;
  font-weight: 700;
  line-height: 1.4;
`;

const Notice = styled.p`
  margin: 0;
  color: ${FestivalPassColor.CAPTION};
  font-size: 13px;
`;

interface FullTableUsageCardProps {
  usage: TableUsage;
  fullMinutes: number;
  stayDifference: number | null;
  dayWord: string;
}

function FullTableUsageCard({ usage, fullMinutes, stayDifference, dayWord }: FullTableUsageCardProps) {
  const { slots, tableCount, stay } = usage;
  const fullLabel = `약 ${formatMinutesToTime(Math.round(fullMinutes / ROUNDING_MINUTES) * ROUNDING_MINUTES)}`;

  return (
    <SectionCard title={`${dayWord} 테이블 사용`} isLargeTitle>
      <Stats>
        <Stat>
          <Label>테이블 {tableCount}개가 모두 차 있던 시간</Label>
          <Value isAccent>{fullLabel}</Value>
        </Stat>
        {stay.medianMinutes !== null && (
          <Stat>
            <Label>손님이 머문 시간</Label>
            <Value>보통 {formatMinutesToTime(stay.medianMinutes)}</Value>
          </Stat>
        )}
        {stay.medianMinutes !== null && stayDifference !== null && (
          <Stat>
            <Label>다른 주점 손님이 머문 시간</Label>
            <Value>보통 {formatMinutesToTime(stay.medianMinutes - stayDifference)}</Value>
          </Stat>
        )}
      </Stats>
      <TableUsageChart slots={slots} tableCount={tableCount} height={CHART_HEIGHT} isHighlighted={({ usedTables }) => usedTables >= tableCount} />
      <Notice>막대는 30분마다 손님이 있던 테이블 개수 · 빈 테이블이 없던 시간은 모두 더해 {fullLabel}</Notice>
    </SectionCard>
  );
}

export default FullTableUsageCard;
