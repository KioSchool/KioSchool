import type { BenchmarkAvailabilityGroup, SoldOutSummary } from '@@types/festivalPass';
import type { DailyStatistics, Workspace } from '@@types/index';
import ViewPlaceholder from '@components/admin/festival-pass/common/ViewPlaceholder';
import ExampleArea from '@components/admin/festival-pass/example/ExampleArea';
import ViewStack from '@components/admin/festival-pass/layout/ViewStack';
import useFestivalPassFetch from '@hooks/admin/useFestivalPassFetch';
import { formatDigitalClock } from '@utils/festivalPassTime';
import { formatAverageCurrency, formatCurrency, formatNumber } from '@utils/formatNumber';
import FreeRecord, { FreeRecordStat } from './FreeRecord';
import UnpaidHeroSwitch from './UnpaidHeroSwitch';
import { getRecordedDayStory } from './heroStory';
import { NORMAL_DAY_STEPS, SOLD_OUT_DAY_STEPS } from './infoTileData';
import type { UnpaidOffer } from './unpaidOffer';

const PAST_RECORD_NOTE = '지금 시작해도 첫날 기록부터 볼 수 있어요';

const getStats = ({ totalRevenue, totalOrders, averageOrderAmount, lastOrderAt }: DailyStatistics): FreeRecordStat[] => [
  { label: '매출', value: formatCurrency(totalRevenue) },
  { label: '주문', value: `${formatNumber(totalOrders)}건` },
  { label: '마지막 주문', value: lastOrderAt ? formatDigitalClock(lastOrderAt) : '-' },
  { label: '평균 주문 금액', value: formatAverageCurrency(averageOrderAmount) },
];

interface UnpaidDayViewProps {
  workspace: Workspace;
  recordDate: string;
  dayWord: string;
  unpaidOffer: UnpaidOffer;
}

function UnpaidDayView({ workspace, recordDate, dayWord, unpaidOffer }: UnpaidDayViewProps) {
  const { id: workspaceId, tableCount } = workspace;
  const params = { workspaceId, date: recordDate };
  const summary = useFestivalPassFetch<SoldOutSummary>('/sold-outs/summary', params);
  const availability = useFestivalPassFetch<{ groups: BenchmarkAvailabilityGroup[] }>('/benchmarks/availability', params);
  const statistics = useFestivalPassFetch<DailyStatistics>('/statistics', params);

  const isLoading = summary.isLoading || availability.isLoading;
  if (isLoading || !availability.data) return <ViewPlaceholder hasError={availability.hasError} onRetry={availability.refetch} />;

  const story = getRecordedDayStory(summary.data, availability.data.groups, tableCount);

  return (
    <ViewStack>
      <UnpaidHeroSwitch
        story={story}
        dayWord={dayWord}
        infoSteps={story.type === 'sold-out' ? SOLD_OUT_DAY_STEPS : NORMAL_DAY_STEPS}
        unpaidOffer={unpaidOffer}
        note={PAST_RECORD_NOTE}
      />
      {statistics.data && <FreeRecord title={`${dayWord} 기록`} stats={getStats(statistics.data)} />}
      {!unpaidOffer.depositStatus && <ExampleArea variant="during" workspaceId={workspaceId} tableCount={tableCount} expiresOn={unpaidOffer.expiresOn} />}
    </ViewStack>
  );
}

export default UnpaidDayView;
