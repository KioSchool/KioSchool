import { useState } from 'react';
import styled from '@emotion/styled';
import type { BenchmarkMetric, Festival, FestivalResults, MenuSales, Settlement, SoldOutDay } from '@@types/festivalPass';
import { Order, OrderStatus, Workspace } from '@@types/index';
import CardPlaceholder from '@components/admin/festival-pass/common/CardPlaceholder';
import ViewPlaceholder from '@components/admin/festival-pass/common/ViewPlaceholder';
import ViewStack from '@components/admin/festival-pass/layout/ViewStack';
import RecapModal from '@components/admin/festival-pass/recap/RecapModal';
import RecapPaidHero from '@components/admin/festival-pass/recap/RecapPaidHero';
import useFestivalPassFetch from '@hooks/admin/useFestivalPassFetch';
import { addDaysToDate, BUSINESS_DAY_START_TIME } from '@utils/festivalPassTime';
import { getDayRecords } from '@utils/settlementReport';
import DailyRecordCard from './DailyRecordCard';
import FeedbackCard from './FeedbackCard';
import ResultStatCard from './ResultStatCard';
import SettlementCard from './SettlementCard';
import { getResultStats } from './resultStats';

const StatRow = styled.div`
  gap: 20px;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
`;

interface PaidResultViewProps {
  workspace: Workspace;
  festival: Festival;
  expiresOn: string | null;
}

function PaidResultView({ workspace, festival, expiresOn }: PaidResultViewProps) {
  const { id: workspaceId, name } = workspace;
  const { startDate, endDate, days } = festival;
  const [isRecapOpen, setIsRecapOpen] = useState(false);
  const range = { workspaceId, startDate, endDate };

  const results = useFestivalPassFetch<FestivalResults>('/festival-results', { workspaceId, startDate });
  const benchmarks = useFestivalPassFetch<{ metrics: BenchmarkMetric[] }>('/benchmarks', { ...range, metrics: 'REVENUE_PER_USED_TABLE' });
  const menuSales = useFestivalPassFetch<MenuSales>('/menu-sales', range);
  const soldOuts = useFestivalPassFetch<{ days: SoldOutDay[] }>('/sold-outs', range);
  const settlement = useFestivalPassFetch<Settlement>('/settlement', { workspaceId, startDate });
  const cancelledOrders = useFestivalPassFetch<Order[]>('/orders', {
    workspaceId,
    startDate: `${startDate}T${BUSINESS_DAY_START_TIME}`,
    endDate: `${addDaysToDate(endDate, 1)}T${BUSINESS_DAY_START_TIME}`,
    statuses: OrderStatus.CANCELLED,
  });

  const requests = [results, benchmarks, menuSales, soldOuts];
  if (!results.data || !benchmarks.data || !menuSales.data || !soldOuts.data) {
    return <ViewPlaceholder hasError={requests.some(({ hasError }) => hasError)} onRetry={() => requests.forEach(({ refetch }) => refetch())} />;
  }

  const records = getDayRecords(menuSales.data, days);
  const settlementRequests = [settlement, cancelledOrders];

  return (
    <ViewStack>
      <RecapPaidHero dayCount={days.length} onOpen={() => setIsRecapOpen(true)} />
      <StatRow>
        {getResultStats(results.data, benchmarks.data.metrics, festival, records).map((stat) => (
          <ResultStatCard key={stat.label} stat={stat} />
        ))}
      </StatRow>
      {settlement.data && cancelledOrders.data ? (
        <SettlementCard
          key={settlement.data.version}
          workspaceId={workspaceId}
          workspaceName={name}
          festival={festival}
          settlement={settlement.data}
          menuSales={menuSales.data}
          cancelledOrders={cancelledOrders.data}
          expiresOn={expiresOn}
          onConflict={settlement.refetch}
        />
      ) : (
        <CardPlaceholder
          title="결산"
          hasError={settlementRequests.some(({ hasError }) => hasError)}
          onRetry={() => settlementRequests.forEach(({ refetch }) => refetch())}
        />
      )}
      <DailyRecordCard
        workspaceId={workspaceId}
        records={records}
        soldOutDays={soldOuts.data.days}
        metrics={days.length === 1 ? benchmarks.data.metrics : null}
      />
      <FeedbackCard />
      {isRecapOpen && <RecapModal workspaceId={workspaceId} startDate={startDate} onClose={() => setIsRecapOpen(false)} />}
    </ViewStack>
  );
}

export default PaidResultView;
