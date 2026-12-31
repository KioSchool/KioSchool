import styled from '@emotion/styled';
import type { BenchmarkGroup, ServingTimes } from '@@types/festivalPass';
import CardMessage from '@components/admin/festival-pass/common/CardMessage';
import PassBadge from '@components/admin/festival-pass/common/PassBadge';
import SectionCard from '@components/admin/festival-pass/common/SectionCard';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { getUnavailableLabel } from '@utils/festivalPass';
import { addOneHour, formatAxisClock, formatClockRange } from '@utils/festivalPassTime';
import { formatManwon } from '@utils/formatNumber';
import FactList from './FactList';

const PERCENT = 100;

const Summary = styled.div`
  gap: 12px;
  color: ${FestivalPassColor.SUB_TEXT};
  font-size: 14px;
  ${rowFlex({ align: 'center' })}
`;

const Minutes = styled.strong`
  color: ${FestivalPassColor.TEXT};
  font-size: 30px;
  line-height: 1.3;
`;

const Chart = styled.div`
  height: 90px;
  gap: 14px;
  ${rowFlex({ align: 'stretch' })}
`;

const Column = styled.div`
  flex: 1;
  min-width: 0;
  gap: 6px;
  color: ${FestivalPassColor.CAPTION};
  font-size: 13px;
  ${colFlex({ justify: 'flex-end', align: 'center' })}
`;

const Bar = styled.div<{ heightPercent: number; isSlowest: boolean }>`
  width: 100%;
  height: ${({ heightPercent }) => heightPercent / 2}%;
  border-radius: 6px;
  background: ${({ isSlowest }) => (isSlowest ? Color.KIO_ORANGE : FestivalPassColor.BAR_LIGHT)};
`;

const Value = styled.span<{ isSlowest: boolean }>`
  color: ${({ isSlowest }) => (isSlowest ? FestivalPassColor.ACCENT_TEXT : FestivalPassColor.SUB_TEXT)};
  font-weight: ${({ isSlowest }) => (isSlowest ? 700 : 400)};
`;

function getDifferenceLabel(difference: number): string {
  if (difference === 0) return '다른 주점과 같아요';
  return `${Math.abs(difference)}분 ${difference < 0 ? '빨라요' : '느려요'}`;
}

interface ServingTimeCardProps {
  serving: ServingTimes;
  // 다른 주점의 가운데 값과 비교할 수 없으면 undefined
  peerGroup: BenchmarkGroup | undefined;
  missedRevenue: number;
}

function ServingTimeCard({ serving, peerGroup, missedRevenue }: ServingTimeCardProps) {
  const { medianMinutes, hours, unavailableReason } = serving;
  const difference = peerGroup?.differenceFromMedian ?? null;
  const peerLabel = peerGroup?.group === 'ALL_TIME' ? '역대 주점은' : '같은 날 다른 주점은';

  if (medianMinutes === null || hours.length === 0) {
    return (
      <SectionCard title="음식이 나가기까지 걸린 시간">
        <CardMessage>{getUnavailableLabel(unavailableReason)}</CardMessage>
      </SectionCard>
    );
  }

  const slowestHour = hours.reduce((slowest, hour) => (hour.medianMinutes > slowest.medianMinutes ? hour : slowest));
  const facts = [
    {
      label: '가장 오래 걸린 때',
      value: `${formatClockRange(slowestHour.startAt, addOneHour(slowestHour.startAt))}에 ${slowestHour.medianMinutes}분`,
    },
    { label: '품절로 놓친 금액', value: missedRevenue > 0 ? `약 ${formatManwon(missedRevenue)}` : '없음' },
  ];

  return (
    <SectionCard title="음식이 나가기까지 걸린 시간">
      <Summary>
        <Minutes>{medianMinutes}분</Minutes>
        {difference !== null && <PassBadge tone="tint">{getDifferenceLabel(difference)}</PassBadge>}
        {difference !== null && `${peerLabel} 보통 ${medianMinutes - difference}분`}
      </Summary>
      <Chart>
        {hours.map(({ startAt, medianMinutes: minutes }) => {
          const isSlowest = startAt === slowestHour.startAt;
          return (
            <Column key={startAt}>
              <Value isSlowest={isSlowest}>{minutes}분</Value>
              <Bar heightPercent={(minutes / slowestHour.medianMinutes) * PERCENT} isSlowest={isSlowest} />
              {formatAxisClock(startAt)}
            </Column>
          );
        })}
      </Chart>
      <FactList facts={facts} />
    </SectionCard>
  );
}

export default ServingTimeCard;
