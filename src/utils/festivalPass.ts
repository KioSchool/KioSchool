import { parseISO, subMonths } from 'date-fns';
import type { AnalysisUnavailableReason, BenchmarkGroup, BenchmarkMetric, BenchmarkMetricType, Festival, FestivalPass } from '@@types/festivalPass';
import type { User, Workspace } from '@@types/index';
import { MIN_PEER_COUNT } from '@constants/festivalPass';
import { getBusinessDate } from './dashboard';
import { formatDateToYmd } from './formatDate';
import { formatDateRangeLabel, formatLongDate, getDaysUntil, isNextDay } from './festivalPassTime';

const PERCENT = 100;
const SPRING_LAST_MONTH = 8;
const MONTHS_PER_SEASON = 6;

export const DAY_ORDINALS = ['첫날', '둘째 날', '셋째 날', '넷째 날', '다섯째 날', '여섯째 날', '일곱째 날'];
const LAST_DAY_LABEL = '마지막 날';

export const getToday = (): string => formatDateToYmd(getBusinessDate());

export const isWaitingDeposit = (pass: FestivalPass | undefined): boolean => pass?.status === 'REQUESTED' || pass?.status === 'DEPOSIT_NOT_FOUND';

export const isWorkspaceOwner = (user: User, workspace: Workspace): boolean => user.id !== 0 && workspace.owner.id === user.id;

// 시즌 이름은 슈퍼어드민이 자유롭게 적는 값이라 시즌이 끝나는 날로 봄과 가을을 가른다
const isSpringSeason = (expiresOn: string): boolean => parseISO(expiresOn).getMonth() < SPRING_LAST_MONTH;

/** 2027년 봄 축제 */
const getSeasonLabel = (expiresOn: string): string => `${parseISO(expiresOn).getFullYear()}년 ${isSpringSeason(expiresOn) ? '봄' : '가을'} 축제`;

/** 2027 봄 축제 RECAP */
export const getRecapTitle = (startDate: string): string => `${parseISO(startDate).getFullYear()} ${isSpringSeason(startDate) ? '봄' : '가을'} 축제 RECAP`;

const getNextSeasonLabel = (expiresOn: string): string => (isSpringSeason(expiresOn) ? '가을 축제' : '다음 봄 축제');

export interface FestivalPassOffer {
  price: number;
  regularPrice: number;
  discountPercent: number;
  seasonLabel: string;
  nextSeasonLabel: string;
  expiresOnLabel: string;
}

export function getFestivalPassOffer(pass: FestivalPass | undefined): FestivalPassOffer | null {
  if (!pass || pass.price === null || pass.regularPrice === null || pass.expiresOn === null) return null;

  return {
    price: pass.price,
    regularPrice: pass.regularPrice,
    discountPercent: Math.floor(((pass.regularPrice - pass.price) / pass.regularPrice) * PERCENT),
    seasonLabel: getSeasonLabel(pass.expiresOn),
    nextSeasonLabel: getNextSeasonLabel(pass.expiresOn),
    expiresOnLabel: formatLongDate(pass.expiresOn),
  };
}

// 서버가 시즌이 끝나는 날만 알려 줘서, 시즌은 반년이라고 보고 시작하는 날을 어림한다
const isInSeasonOnSale = (date: string, expiresOn: string | null | undefined): boolean =>
  !!expiresOn && date <= expiresOn && date > formatDateToYmd(subMonths(parseISO(expiresOn), MONTHS_PER_SEASON));

/** 지금 파는 패스를 사도 열리지 않는, 시즌이 끝난 뒤의 축제인지 */
export const isFestivalAfterSeason = (festival: Festival, expiresOn: string): boolean => !festival.unlocked && festival.startDate > expiresOn;

/**
 * 지금 볼 축제 하나를 고른다. 열리는 중, 다음 축제, 끝난 축제 순서다.
 * 끝난 축제는 이미 열려 있거나 지금 파는 패스로 열 수 있을 때만 보여 준다.
 */
export function pickCurrentFestival(festivals: Festival[], pass: FestivalPass | undefined): Festival | null {
  const ongoing = festivals.find(({ phase }) => phase === 'ONGOING');
  if (ongoing) return ongoing;

  const upcoming = festivals.filter(({ phase }) => phase === 'UPCOMING').sort((a, b) => a.startDate.localeCompare(b.startDate))[0];
  if (upcoming) return upcoming;

  const ended = festivals.filter(({ phase, unlocked, startDate }) => phase === 'ENDED' && (unlocked || isInSeasonOnSale(startDate, pass?.expiresOn)));
  return ended.sort((a, b) => b.startDate.localeCompare(a.startDate))[0] ?? null;
}

export function getFestivalDayName(festival: Festival, date: string): string {
  const index = festival.days.findIndex((day) => day.date === date);
  if (index === 0) return DAY_ORDINALS[0];
  if (index === festival.days.length - 1) return LAST_DAY_LABEL;
  return DAY_ORDINALS[index] ?? `${index + 1}일째`;
}

export function getFestivalStatusLabel(festival: Festival | null, today: string): string | null {
  if (!festival) return null;
  if (festival.phase === 'UPCOMING') return `축제까지 ${getDaysUntil(festival.startDate, today)}일`;
  if (festival.phase === 'ENDED') return formatDateRangeLabel(festival.startDate, festival.endDate);
  if (!festival.days.some((day) => day.date === today)) return formatDateRangeLabel(festival.startDate, festival.endDate);
  return `축제 ${getFestivalDayName(festival, today)}`;
}

/** 오늘보다 앞선 마지막 영업일 */
export function getPreviousFestivalDate(festival: Festival, date: string): string | null {
  const previousDays = festival.days.filter((day) => day.date < date && (day.closed || day.orderCount > 0));
  return previousDays[previousDays.length - 1]?.date ?? null;
}

export const getDayWord = (recordDate: string, today: string, fallback: string): string => (isNextDay(today, recordDate) ? '어제' : fallback);

export const findMetric = (metrics: BenchmarkMetric[], type: BenchmarkMetricType): BenchmarkMetric | undefined => metrics.find(({ metric }) => metric === type);

export const findGroup = (metric: BenchmarkMetric | undefined, type: BenchmarkGroup['group']): BenchmarkGroup | undefined =>
  metric?.groups.find(({ group, rank }) => group === type && rank !== null);

/** 그날 영업한 주점 수에는 우리도 들어 있어서, 1곳이면 비교할 주점이 없다 */
export const isAloneOnDay = (sameDay: BenchmarkGroup | undefined): boolean => sameDay?.workspaceCount === 1;

/** 그날 영업한 주점이 적으면 역대 주점과 비교한 값을 쓴다 */
export function pickRankGroup(metric: BenchmarkMetric | undefined): BenchmarkGroup | undefined {
  const sameDay = findGroup(metric, 'SAME_DAY');
  if (sameDay && (sameDay.workspaceCount ?? 0) >= MIN_PEER_COUNT) return sameDay;
  return findGroup(metric, 'ALL_TIME') ?? (isAloneOnDay(sameDay) ? undefined : sameDay);
}

/** 가운데 값과 비교할 주점들. 그날 영업한 주점이 적으면 역대 주점이다 */
export function findMedianGroup(metric: BenchmarkMetric | undefined): BenchmarkGroup | undefined {
  const findByType = (type: BenchmarkGroup['group']) =>
    metric?.groups.find(({ group, differenceFromMedian }) => group === type && differenceFromMedian !== null);
  return findByType('SAME_DAY') ?? findByType('ALL_TIME');
}

/** 우리 값에서 다른 주점의 가운데 값을 뺀 차이. 비교할 주점이 없으면 null이다 */
export const getMedianDifference = (metric: BenchmarkMetric | undefined): number | null => findMedianGroup(metric)?.differenceFromMedian ?? null;

export const BENCHMARK_SIDE_LABEL = { TOP: '상위', BOTTOM: '하위' } as const;

export const getPercentLabel = ({ side, percent }: BenchmarkGroup): string | null =>
  side === null || percent === null ? null : `${BENCHMARK_SIDE_LABEL[side]} ${percent}%`;

const UNAVAILABLE_REASON_LABEL: Record<AnalysisUnavailableReason, string> = {
  NO_ORDERS: '이날 받은 주문이 없어요.',
  NOT_ENOUGH_RECORDS: '기록이 적어서 아직 계산할 수 없어요.',
  NOT_ENOUGH_PEERS: '비교할 주점이 아직 적어요.',
  NO_SAME_MENU: '같은 메뉴를 판 주점이 아직 적어요.',
  SESSION_END_NOT_RECORDED: '테이블 사용을 끝낸 기록이 없어서 계산할 수 없어요.',
  DAY_NOT_CLOSED: '영업 기록을 모으고 있어요. 다음 날 오전 9시 10분부터 볼 수 있어요.',
};

export const getUnavailableLabel = (reason: AnalysisUnavailableReason | null | undefined): string =>
  reason ? UNAVAILABLE_REASON_LABEL[reason] : '아직 보여 드릴 기록이 없어요.';

export const toPercent = (ratio: number): number => Math.round(ratio * PERCENT);
