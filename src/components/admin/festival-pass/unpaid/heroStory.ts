import type { BenchmarkAvailabilityGroup, BenchmarkGroupType, SoldOutSummary } from '@@types/festivalPass';
import { MIN_PEER_COUNT } from '@constants/festivalPass';
import { formatManwon, formatNumber } from '@utils/formatNumber';

/** 첫 장면이 하는 이야기. 주점이 겪은 일에 따라 하나를 고른다 */
export type HeroStory =
  | { type: 'daily-sales'; tableCount: number; similarCount: number | null }
  | { type: 'sold-out'; soldOutMenuCount: number; missedLabel: string }
  | { type: 'rank'; group: BenchmarkGroupType; workspaceCount: number };

const findCount = (groups: BenchmarkAvailabilityGroup[], type: BenchmarkGroupType): number =>
  groups.find(({ group, unavailableReason }) => group === type && unavailableReason === null)?.workspaceCount ?? 0;

export function getBeforeFestivalStory(tableCount: number, groups: BenchmarkAvailabilityGroup[]): HeroStory {
  return { type: 'daily-sales', tableCount, similarCount: findCount(groups, 'SIMILAR_TABLES') || null };
}

/** 품절로 놓친 금액이 먼저고, 품절이 없던 날은 순위를 묻는다. 비교할 주점도 없으면 축제 전 이야기를 쓴다 */
export function getRecordedDayStory(summary: SoldOutSummary | null, groups: BenchmarkAvailabilityGroup[], tableCount: number): HeroStory {
  if (summary && summary.soldOutMenuCount > 0 && summary.missedRevenueAtLeast) {
    return { type: 'sold-out', soldOutMenuCount: summary.soldOutMenuCount, missedLabel: formatManwon(summary.missedRevenueAtLeast) };
  }

  const sameDayCount = findCount(groups, 'SAME_DAY');
  if (sameDayCount >= MIN_PEER_COUNT) return { type: 'rank', group: 'SAME_DAY', workspaceCount: sameDayCount };

  const allTimeCount = findCount(groups, 'ALL_TIME');
  if (allTimeCount >= MIN_PEER_COUNT) return { type: 'rank', group: 'ALL_TIME', workspaceCount: allTimeCount };

  return getBeforeFestivalStory(tableCount, groups);
}

export interface HeroCopy {
  tabLabel: string;
  titleLines: { text: string; accent?: string; rest?: string }[];
  descriptionLines: string[];
  waitingDescription: string;
}

export function getHeroCopy(story: HeroStory, dayWord: string): HeroCopy {
  if (story.type === 'sold-out') {
    return {
      tabLabel: `${dayWord} 놓친 금액`,
      titleLines: [{ text: `${dayWord} 품절 때문에` }, { text: '', accent: story.missedLabel, rest: ' 넘게 못 팔았어요' }],
      descriptionLines: ['품절된 뒤에도 다른 메뉴 주문은 계속 들어왔어요.', '어떤 메뉴가 몇 개 부족했는지 알려 드려요.'],
      waitingDescription: '입금이 확인되면 무엇이 얼마나 부족했는지 첫날 기록부터 볼 수 있습니다.',
    };
  }

  if (story.type === 'rank') {
    const countLabel = `${formatNumber(story.workspaceCount)}곳`;
    const peerLabel = story.group === 'SAME_DAY' ? countLabel : `역대 주점 ${countLabel}`;
    return {
      tabLabel: `${dayWord} 우리 순위`,
      titleLines: [{ text: `${dayWord} 평균 테이블 매출은` }, { text: `${peerLabel} 중 `, accent: '몇 등', rest: '일까요?' }],
      descriptionLines: [`${story.group === 'SAME_DAY' ? `${dayWord} 영업한 주점` : '지난 축제 주점'} 사이의`, '우리 순위를 알려 드려요.'],
      waitingDescription: '입금이 확인되면 우리 순위와 바빴던 시간을 첫날 기록부터 볼 수 있습니다.',
    };
  }

  const similarLabel = story.similarCount ? `주점 ${formatNumber(story.similarCount)}곳의` : '다른 주점의';
  return {
    tabLabel: '비슷한 주점의 하루 매출',
    titleLines: [{ text: `테이블 ${story.tableCount}개면` }, { text: '하루에 ', accent: '얼마를', rest: ' 팔까요?' }],
    descriptionLines: [`테이블 개수가 비슷한 ${similarLabel}`, '하루 매출을 알려 드려요.'],
    waitingDescription: '입금이 확인되면 비슷한 주점의 하루 매출과 메뉴 가격을 볼 수 있습니다.',
  };
}

export const INFO_SCENE_COPY: HeroCopy = {
  tabLabel: '축제 패스로 받는 정보',
  titleLines: [{ text: '준비부터 결산까지,' }, { text: '', accent: '날마다', rest: ' 도와드려요' }],
  descriptionLines: ['필요한 정보를 날마다 알려 드려요.', '테이블도 100개까지 놓을 수 있어요.'],
  waitingDescription: '',
};
