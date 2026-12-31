import styled from '@emotion/styled';
import type { BenchmarkMetric } from '@@types/festivalPass';
import useFestivalPassFetch from '@hooks/admin/useFestivalPassFetch';
import { findGroup, findMetric, getPercentLabel, isAloneOnDay } from '@utils/festivalPass';

const Cell = styled.td`
  font-size: 15px;
`;

function getRankLabel(metrics: BenchmarkMetric[]): string {
  const group = findGroup(findMetric(metrics, 'REVENUE_PER_USED_TABLE'), 'SAME_DAY');
  if (!group) return '비교할 주점이 적어요';
  if (isAloneOnDay(group)) return '비교할 주점이 없어요';
  return [`${group.workspaceCount}곳 중 ${group.rank}등`, getPercentLabel(group)].filter(Boolean).join(' · ');
}

interface DayRankCellProps {
  workspaceId: number;
  date: string;
  metrics: BenchmarkMetric[] | null;
}

function DayRankCell({ workspaceId, date, metrics }: DayRankCellProps) {
  const { data, hasError } = useFestivalPassFetch<{ metrics: BenchmarkMetric[] }>(metrics ? null : '/benchmarks', {
    workspaceId,
    startDate: date,
    endDate: date,
    metrics: 'REVENUE_PER_USED_TABLE',
  });
  const dayMetrics = metrics ?? data?.metrics;

  if (hasError) return <Cell>불러오지 못했어요</Cell>;
  return <Cell>{dayMetrics && getRankLabel(dayMetrics)}</Cell>;
}

export default DayRankCell;
