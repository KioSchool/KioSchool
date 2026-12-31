import type { BenchmarkMetric, Festival, FestivalResults } from '@@types/festivalPass';
import { findGroup, findMetric, getFestivalDayName, getPercentLabel } from '@utils/festivalPass';
import { addOneHour, formatClockRange, formatDayLabel, formatMonthDay } from '@utils/festivalPassTime';
import { formatCurrency, formatManwon, formatNumber } from '@utils/formatNumber';
import type { DayRecord } from '@utils/settlementReport';
import type { ResultStat } from './ResultStatCard';

// 이보다 적은 차이는 자랑할 만한 숫자가 아니라 다른 값을 보여 준다
const MIN_NOTABLE_AMOUNT = 50_000;

/** 다른 주점보다 더 판 돈, 첫날보다 더 판 돈, 모두 합친 매출 순서로 자랑할 만한 값을 고른다 */
function getRevenueStat({ revenue, orderCount, extraRevenue }: FestivalResults, records: DayRecord[]): ResultStat {
  const { amount } = extraRevenue;
  if (amount !== null && amount >= MIN_NOTABLE_AMOUNT) {
    return {
      label: '다른 주점보다 더 판 돈',
      value: `약 ${formatManwon(amount)}`,
      caption: `테이블 개수가 우리와 비슷한 중간 순위 주점\n약 ${formatManwon(revenue - amount)}`,
    };
  }

  const firstDay = records[0];
  const lastDay = records[records.length - 1];
  const growth = lastDay.revenue - firstDay.revenue;
  if (records.length > 1 && growth >= MIN_NOTABLE_AMOUNT) {
    return {
      label: '마지막 날, 첫날보다 더 판 돈',
      value: `약 ${formatManwon(growth)}`,
      caption: `첫날 ${formatManwon(firstDay.revenue)}, 마지막 날 ${formatManwon(lastDay.revenue)}`,
    };
  }

  return {
    label: records.length === 1 ? '하루 동안 판 돈' : `${records.length}일 동안 판 돈`,
    value: formatManwon(revenue),
    caption: `주문 ${formatNumber(orderCount)}건, ${formatCurrency(revenue)}`,
  };
}

function getRankStat(metrics: BenchmarkMetric[]): ResultStat | null {
  const group = findGroup(findMetric(metrics, 'REVENUE_PER_USED_TABLE'), 'ALL_TIME');
  if (!group || group.side !== 'TOP') return null;

  return { label: '평균 테이블 매출 순위', value: getPercentLabel(group) ?? '', caption: `역대 주점 ${group.workspaceCount}곳 중 ${group.rank}등` };
}

const getBestDayStat = (records: DayRecord[]): ResultStat | null => {
  if (records.length === 1) return null;
  const best = records.reduce((currentBest, record) => (record.revenue > currentBest.revenue ? record : currentBest));
  return { label: '가장 많이 판 날', value: formatDayLabel(best.date), caption: `주문 ${formatNumber(best.orderCount)}건, ${formatCurrency(best.revenue)}` };
};

function getBestHourStat({ bestHour }: FestivalResults): ResultStat | null {
  if (!bestHour) return null;
  const { startAt, revenue, orderCount } = bestHour;
  return {
    label: '한 시간에 가장 많이 판 돈',
    value: formatCurrency(revenue),
    caption: `${formatMonthDay(startAt)} ${formatClockRange(startAt, addOneHour(startAt))} · 주문 ${formatNumber(orderCount)}건`,
  };
}

function getPriceStat({ priceIncrease }: FestivalResults, festival: Festival): ResultStat | null {
  if (!priceIncrease || priceIncrease.revenue < MIN_NOTABLE_AMOUNT) return null;
  return {
    label: '가격을 올려 더 받은 돈',
    value: formatCurrency(priceIncrease.revenue),
    caption: `${getFestivalDayName(festival, priceIncrease.firstRaisedOn)}부터 메뉴 ${priceIncrease.menuCount}개 가격 인상`,
  };
}

/** 카드 자리는 셋이다. 순위나 가격 인상이 자랑할 만하지 않으면 가장 많이 판 날과 시간으로 채운다 */
export function getResultStats(results: FestivalResults, metrics: BenchmarkMetric[], festival: Festival, records: DayRecord[]): ResultStat[] {
  const middleStat = getRankStat(metrics) ?? getBestDayStat(records);
  const lastStat = getPriceStat(results, festival) ?? getBestHourStat(results);
  return [getRevenueStat(results, records), middleStat, lastStat].filter((stat): stat is ResultStat => stat !== null);
}
