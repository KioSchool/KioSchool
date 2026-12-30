import type { BenchmarkMetric, ServingTimes } from '@@types/festivalPass';
import ServingTimeCard from '@components/admin/festival-pass/card/ServingTimeCard';
import CardPlaceholder from '@components/admin/festival-pass/common/CardPlaceholder';
import useFestivalPassFetch from '@hooks/admin/useFestivalPassFetch';
import { findMetric, getMedianDifference } from '@utils/festivalPass';

interface ServingTimeSectionProps {
  workspaceId: number;
  recordDate: string;
  metrics: BenchmarkMetric[];
  missedRevenue: number;
}

function ServingTimeSection({ workspaceId, recordDate, metrics, missedRevenue }: ServingTimeSectionProps) {
  const { data, hasError, refetch } = useFestivalPassFetch<ServingTimes>('/serving-times', { workspaceId, date: recordDate });
  if (!data) return <CardPlaceholder title="음식이 나가기까지 걸린 시간" hasError={hasError} onRetry={refetch} />;

  return <ServingTimeCard serving={data} difference={getMedianDifference(findMetric(metrics, 'SERVING_MINUTES'))} missedRevenue={missedRevenue} />;
}

export default ServingTimeSection;
