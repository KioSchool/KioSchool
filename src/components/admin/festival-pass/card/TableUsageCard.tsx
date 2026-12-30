import styled from '@emotion/styled';
import type { TableUsage } from '@@types/festivalPass';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { formatMinutesToTime } from '@utils/formatDate';
import { formatClockRange } from '@utils/festivalPassTime';
import { getUsageRanges } from '@utils/tableUsage';
import SectionCard from '@components/admin/festival-pass/common/SectionCard';
import TableUsageChart from './TableUsageChart';
import TipBox from './TipBox';

const CHART_HEIGHT = 170;

const Row = styled.div`
  gap: 40px;
  ${rowFlex()}
`;

// 제목 줄 오른쪽에서 막대가 시작한다
const ChartArea = styled.div`
  flex: 1;
  min-width: 0;
  margin-top: -52px;
  ${rowFlex()}
`;

const Summary = styled.div`
  flex-shrink: 0;
  width: 372px;
  gap: 4px;
  ${colFlex()}
`;

const PeakLabel = styled.span`
  font-size: 16px;
  font-weight: 700;
`;

const Peak = styled.strong`
  color: ${Color.KIO_ORANGE};
  font-size: 28px;
  line-height: 1.4;
`;

const PeakCaption = styled.span`
  margin-bottom: 14px;
  padding-bottom: 18px;
  border-bottom: 1px solid ${FestivalPassColor.LINE};
  color: ${FestivalPassColor.SUB_TEXT};
  font-size: 14px;
`;

const StayRow = styled.div`
  color: ${FestivalPassColor.SUB_TEXT};
  font-size: 15px;
  line-height: 1.7;
  ${rowFlex({ justify: 'space-between' })}
`;

const StayValue = styled.strong<{ isAccent?: boolean }>`
  color: ${({ isAccent }) => (isAccent ? FestivalPassColor.ACCENT_TEXT : FestivalPassColor.TEXT)};
  font-size: 16px;
`;

const Notice = styled.p`
  margin: 0;
  color: ${FestivalPassColor.CAPTION};
  font-size: 13px;
`;

function getStayDifferenceLabel(difference: number): string {
  if (difference === 0) return '같음';
  return `${formatMinutesToTime(Math.abs(difference))} ${difference > 0 ? '긺' : '짧음'}`;
}

interface TableUsageCardProps {
  usage: TableUsage;
  // 다른 주점의 가운데 값과의 차이(분). 비교할 주점이 없으면 null
  stayDifference: number | null;
  dayWord: string;
  isToday: boolean;
  isExample?: boolean;
}

function TableUsageCard({ usage, stayDifference, dayWord, isToday, isExample = false }: TableUsageCardProps) {
  const { slots, tableCount, maxUsedTables, stay } = usage;
  const ranges = getUsageRanges(usage);

  return (
    <SectionCard title={`${dayWord} 테이블 사용`} isLargeTitle isExample={isExample}>
      <Row>
        <Summary>
          <PeakLabel>{dayWord} 가장 바빴던 시간</PeakLabel>
          {ranges && <Peak>{formatClockRange(ranges.peak.from, ranges.peak.until)}</Peak>}
          <PeakCaption>
            테이블 {tableCount}개 중 {maxUsedTables}개 사용
          </PeakCaption>
          <StayRow>
            손님이 머문 시간 <StayValue isAccent>{stay.medianMinutes === null ? '기록 부족' : `보통 ${formatMinutesToTime(stay.medianMinutes)}`}</StayValue>
          </StayRow>
          {stay.medianMinutes !== null && stayDifference !== null && (
            <StayRow>
              다른 주점 <StayValue>보통 {formatMinutesToTime(stay.medianMinutes - stayDifference)}</StayValue>
            </StayRow>
          )}
          {stayDifference !== null && (
            <StayRow>
              다른 주점과 차이 <StayValue isAccent>{getStayDifferenceLabel(stayDifference)}</StayValue>
            </StayRow>
          )}
        </Summary>
        <ChartArea>
          <TableUsageChart
            slots={slots}
            tableCount={tableCount}
            height={CHART_HEIGHT}
            isHighlighted={({ startAt }) => ranges !== null && startAt >= ranges.peak.from && startAt < ranges.peak.until}
          />
        </ChartArea>
      </Row>
      {isToday && ranges && <TipBox>{`손님이 몰리는 ${formatClockRange(ranges.busy.from, ranges.busy.until)}에는 일손을 더 두는 걸 추천드려요.`}</TipBox>}
      <Notice>막대는 30분마다 손님이 있던 테이블 개수 · 머문 시간은 사용 시작부터 종료까지</Notice>
    </SectionCard>
  );
}

export default TableUsageCard;
