import type { BenchmarkMetric, DailySalesComparison, TableUsage } from '@@types/festivalPass';
import AddTableBanner from '@components/admin/festival-pass/card/AddTableBanner';
import FullTableUsageCard from '@components/admin/festival-pass/card/FullTableUsageCard';
import TableUsageCard from '@components/admin/festival-pass/card/TableUsageCard';
import CardMessage from '@components/admin/festival-pass/common/CardMessage';
import CardPlaceholder from '@components/admin/festival-pass/common/CardPlaceholder';
import SectionCard from '@components/admin/festival-pass/common/SectionCard';
import ViewStack from '@components/admin/festival-pass/layout/ViewStack';
import useFestivalPassFetch from '@hooks/admin/useFestivalPassFetch';
import { findMetric, getMedianDifference, getUnavailableLabel } from '@utils/festivalPass';
import { wasFull } from '@utils/tableUsage';

interface TableUsageSectionProps {
  workspaceId: number;
  tableCount: number;
  recordDate: string;
  dayWord: string;
  isToday: boolean;
  metrics: BenchmarkMetric[];
}

function TableUsageSection({ workspaceId, tableCount, recordDate, dayWord, isToday, metrics }: TableUsageSectionProps) {
  const { data: usage, hasError, refetch } = useFestivalPassFetch<TableUsage>('/table-usage', { workspaceId, date: recordDate });
  const isFull = usage !== null && wasFull(usage);
  const dailySales = useFestivalPassFetch<DailySalesComparison>(isFull ? '/benchmarks/daily-sales' : null, { workspaceId, tableCounts: tableCount });
  const title = `${dayWord} 테이블 사용`;
  const stayDifference = getMedianDifference(findMetric(metrics, 'STAY_MINUTES'));

  if (!usage) return <CardPlaceholder title={title} hasError={hasError} onRetry={refetch} />;

  if (usage.maxUsedTables === 0) {
    return (
      <SectionCard title={title}>
        <CardMessage>{getUnavailableLabel(usage.stay.unavailableReason ?? 'NO_ORDERS')}</CardMessage>
      </SectionCard>
    );
  }

  if (isFull) {
    return (
      <ViewStack>
        <FullTableUsageCard usage={usage} fullMinutes={usage.full.minutes ?? 0} stayDifference={stayDifference} dayWord={dayWord} />
        {isToday && <AddTableBanner workspaceId={workspaceId} full={usage.full} growth={dailySales.data?.lastDayGrowth ?? null} />}
      </ViewStack>
    );
  }

  return <TableUsageCard usage={usage} stayDifference={stayDifference} dayWord={dayWord} isToday={isToday} />;
}

export default TableUsageSection;
