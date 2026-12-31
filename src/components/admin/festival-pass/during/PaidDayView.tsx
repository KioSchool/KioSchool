import type { BenchmarkMetric, Festival, MenuPairs, SoldOutDay } from '@@types/festivalPass';
import type { DailyStatistics, Workspace } from '@@types/index';
import MenuPairCard from '@components/admin/festival-pass/card/MenuPairCard';
import RankingCard from '@components/admin/festival-pass/card/RankingCard';
import ShortageReasonCard from '@components/admin/festival-pass/card/ShortageReasonCard';
import ViewPlaceholder from '@components/admin/festival-pass/common/ViewPlaceholder';
import SplitRow from '@components/admin/festival-pass/layout/SplitRow';
import ViewStack from '@components/admin/festival-pass/layout/ViewStack';
import useFestivalPassFetch from '@hooks/admin/useFestivalPassFetch';
import { findMetric, pickRankGroup } from '@utils/festivalPass';
import { formatAverageCurrency, formatCurrency } from '@utils/formatNumber';
import { findTopShortage } from '@utils/soldOut';
import type { HeroFact } from './HeroFacts';
import PrepSection from './PrepSection';
import RankHero from './RankHero';
import ServingTimeSection from './ServingTimeSection';
import SoldOutHero from './SoldOutHero';
import SummaryHero from './SummaryHero';
import TableUsageSection from './TableUsageSection';

const METRICS = ['REVENUE_PER_USED_TABLE', 'AVERAGE_ORDER_AMOUNT', 'STAY_MINUTES', 'SERVING_MINUTES', 'ORDER_CHANGE_FROM_FIRST_DAY'].join(',');

function getFacts(statistics: DailyStatistics, firstDay: DailyStatistics | null, dayWord: string): HeroFact[] {
  const facts = [{ label: `${dayWord} 매출`, value: formatCurrency(statistics.totalRevenue) }];
  if (firstDay && firstDay.referenceDate !== statistics.referenceDate) {
    const difference = statistics.totalRevenue - firstDay.totalRevenue;
    facts.push({ label: '첫날보다', value: `${formatCurrency(Math.abs(difference))} ${difference < 0 ? '덜' : '더'} 팔림` });
  }
  facts.push({ label: '평균 주문 금액', value: formatAverageCurrency(statistics.averageOrderAmount) });
  return facts;
}

interface PaidDayViewProps {
  workspace: Workspace;
  festival: Festival;
  // 기록을 볼 날
  recordDate: string;
  dayWord: string;
  // 준비할 개수를 권할 오늘 날짜. 지난 날을 다시 볼 때는 null
  prepDate: string | null;
}

function PaidDayView({ workspace, festival, recordDate, dayWord, prepDate }: PaidDayViewProps) {
  const { id: workspaceId, tableCount } = workspace;
  const { startDate } = festival;
  const isToday = prepDate !== null;
  const dayRange = { workspaceId, startDate: recordDate, endDate: recordDate };

  const soldOuts = useFestivalPassFetch<{ days: SoldOutDay[] }>('/sold-outs', dayRange);
  const benchmarks = useFestivalPassFetch<{ metrics: BenchmarkMetric[] }>('/benchmarks', { ...dayRange, metrics: METRICS });
  const [soldOutDay] = soldOuts.data?.days ?? [];
  const soldOutItems = soldOutDay?.items ?? [];
  const topShortage = findTopShortage(soldOutItems);
  // 품절이 없던 날은 하루 조합만으로 권할 것이 적어서 첫날부터 모은다
  const menuPairs = useFestivalPassFetch<MenuPairs>(soldOuts.data && '/menu-pairs', {
    workspaceId,
    startDate: topShortage ? recordDate : startDate,
    endDate: recordDate,
  });
  const statistics = useFestivalPassFetch<DailyStatistics>('/statistics', { workspaceId, date: recordDate });
  const firstDay = useFestivalPassFetch<DailyStatistics>(recordDate === startDate ? null : '/statistics', { workspaceId, date: startDate });

  const requests = [soldOuts, benchmarks, menuPairs, statistics];
  if (!soldOuts.data || !benchmarks.data || !menuPairs.data || !statistics.data) {
    return <ViewPlaceholder hasError={requests.some(({ hasError }) => hasError)} onRetry={() => requests.forEach(({ refetch }) => refetch())} />;
  }

  const { metrics } = benchmarks.data;
  const rankGroup = pickRankGroup(findMetric(metrics, 'REVENUE_PER_USED_TABLE'));
  const facts = getFacts(statistics.data, firstDay.data, dayWord);

  const renderHero = () => {
    if (topShortage) {
      return (
        <SoldOutHero
          workspaceId={workspaceId}
          recordDate={recordDate}
          dayWord={dayWord}
          prepDate={prepDate}
          item={topShortage}
          menuPairs={isToday ? menuPairs.data : null}
        />
      );
    }

    if (rankGroup?.side === 'TOP') {
      return (
        <RankHero
          group={rankGroup}
          orderChangeMetric={findMetric(metrics, 'ORDER_CHANGE_FROM_FIRST_DAY')}
          dayWord={dayWord}
          hasSoldOut={soldOutItems.length > 0}
          facts={facts}
        />
      );
    }

    return (
      <SummaryHero
        workspaceId={workspaceId}
        dayWord={dayWord}
        prepDate={prepDate}
        orderCount={statistics.data?.totalOrders ?? 0}
        hasSoldOut={soldOutItems.length > 0}
        facts={facts}
      />
    );
  };

  return (
    <ViewStack>
      {renderHero()}
      {prepDate && <PrepSection workspaceId={workspaceId} tableCount={tableCount} date={prepDate} />}
      <TableUsageSection workspaceId={workspaceId} tableCount={tableCount} recordDate={recordDate} dayWord={dayWord} isToday={isToday} metrics={metrics} />
      <SplitRow>
        {topShortage ? (
          <ShortageReasonCard items={[topShortage, ...soldOutItems.filter(({ productId }) => productId !== topShortage.productId)]} />
        ) : (
          <ServingTimeSection workspaceId={workspaceId} recordDate={recordDate} metrics={metrics} missedRevenue={soldOutDay?.missedRevenue ?? 0} />
        )}
        <MenuPairCard
          title={topShortage ? `${dayWord} 함께 많이 주문한 메뉴` : '함께 많이 주문한 메뉴'}
          menuPairs={menuPairs.data}
          workspaceId={workspaceId}
          hasHeadline={!topShortage}
        />
      </SplitRow>
      <RankingCard metrics={metrics} sameDayLabel={dayWord} showsTip={isToday} />
    </ViewStack>
  );
}

export default PaidDayView;
