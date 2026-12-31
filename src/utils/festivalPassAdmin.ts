import { addMinutes, isSameDay, parseISO } from 'date-fns';
import type {
  FestivalPassSeason,
  FestivalPassSeasonValues,
  FestivalPosition,
  PassHistoryRow,
  PassHistoryStatus,
  PendingDeposit,
} from '@@types/festivalPassAdmin';
import { Color } from '@resources/colors';
import { DAY_ORDINALS } from './festivalPass';
import { formatDigitalClock, formatShortDay, getMinutesBetween, toApiDateTime } from './festivalPassTime';
import { withDirectionParticle } from './koreanParticle';

const MINUTES_PER_HOUR = 60;
const DEPOSIT_SEARCH_MARGIN_MINUTES = 30;

// 서버가 디스코드로 다시 알리는 시각과 같다
export const LONG_WAITING_MINUTES = 40;

export const PASS_HISTORY_STATUS_LABEL: Record<PassHistoryStatus, string> = {
  ISSUED: '발급',
  ISSUED_FREE: '무료 발급',
  DEPOSIT_NOT_FOUND: '입금 없음',
  REFUNDED: '환불',
  REVOKED: '발급 취소',
  CANCELLED: '요청 닫음',
};

export const PASS_HISTORY_STATUS_PALETTE: Record<PassHistoryStatus, { background: string; text: string }> = {
  ISSUED: { background: Color.GREEN_FAINT, text: '#0a8f4f' },
  ISSUED_FREE: { background: Color.BLUE_FAINT, text: '#1b7fd1' },
  DEPOSIT_NOT_FOUND: { background: Color.GREY_FAINT, text: Color.TEXT_DEFAULT },
  REFUNDED: { background: Color.LIGHT_RED, text: '#d93636' },
  REVOKED: { background: Color.LIGHT_RED, text: '#d93636' },
  CANCELLED: { background: Color.GREY_FAINT, text: Color.TEXT_DEFAULT },
};

export const PASS_HISTORY_STATUSES = Object.keys(PASS_HISTORY_STATUS_LABEL) as PassHistoryStatus[];

export const getWaitingMinutes = (requestedAt: string, now: Date): number => Math.max(getMinutesBetween(requestedAt, toApiDateTime(now)), 0);

/** 1시간 8분째 */
export function formatWaitingTime(minutes: number): string {
  if (minutes === 0) return '방금';
  const hours = Math.floor(minutes / MINUTES_PER_HOUR);
  const restMinutes = minutes % MINUTES_PER_HOUR;
  return `${[hours > 0 && `${hours}시간`, restMinutes > 0 && `${restMinutes}분`].filter(Boolean).join(' ')}째`;
}

/** 12:12. 오늘이 아니면 날짜를 붙인다 */
export function formatRequestedAt(requestedAt: string, now: Date): string {
  const clock = formatDigitalClock(requestedAt);
  return isSameDay(parseISO(requestedAt), now) ? clock : `${formatShortDay(requestedAt)} ${clock}`;
}

export const formatHandledAt = (handledAt: string): string => `${formatShortDay(handledAt)} ${formatDigitalClock(handledAt)}`;

/** 이름을 바꾸지 않고 보낸 돈을 찾아볼 시간 */
export function getDepositSearchRange(requestedAt: string): { from: string; until: string } {
  const requested = parseISO(requestedAt);
  return {
    from: formatDigitalClock(toApiDateTime(addMinutes(requested, -DEPOSIT_SEARCH_MARGIN_MINUTES))),
    until: formatDigitalClock(toApiDateTime(addMinutes(requested, DEPOSIT_SEARCH_MARGIN_MINUTES))),
  };
}

export function getFestivalPositionLabel(position: FestivalPosition | null): string | null {
  if (!position) return null;
  const { phase, dayNumber, daysUntilStart } = position;
  if (phase === 'ENDED') return '축제 끝남';
  if (dayNumber !== null) return `축제 ${DAY_ORDINALS[dayNumber - 1] ?? `${dayNumber}일째`}`;
  if (daysUntilStart === null) return null;
  return daysUntilStart === 1 ? '축제 하루 전' : `축제 ${daysUntilStart}일 전`;
}

export const getDepositWorkspaceLabel = ({ workspace, festival }: PendingDeposit): string =>
  [`ID ${workspace.id}`, getFestivalPositionLabel(festival)].filter(Boolean).join(' · ');

/** 운영진이 입금한 이름을 다시 적었으면 그 이름으로 찾는다 */
export const getSenderName = ({ depositorName, reportedDepositorName }: PendingDeposit): string => reportedDepositorName ?? depositorName;

/** 통장에 찍힌 이름과 그 아래에 적을 설명 */
export function getHistoryNames(row: PassHistoryRow): { name: string; note: string | null } {
  const { bankDepositorName, depositorName, reason } = row;
  if (row.status === 'REFUNDED') return { name: bankDepositorName ?? depositorName ?? '-', note: reason };

  const isRenamed = bankDepositorName !== null && depositorName !== null && bankDepositorName !== depositorName;
  return { name: bankDepositorName ?? '-', note: reason ?? (isRenamed ? `${withDirectionParticle(depositorName)} 바꾸지 않고 보냄` : null) };
}

/** 받은 돈이 없는 기록은 금액을 적지 않는다 */
export const hasDeposit = ({ status }: PassHistoryRow): boolean => status !== 'DEPOSIT_NOT_FOUND' && status !== 'CANCELLED';

export const SEASON_STATUS = { BEFORE_SALE: 'BEFORE_SALE', ON_SALE: 'ON_SALE', ENDED: 'ENDED' } as const;
export type SeasonStatus = typeof SEASON_STATUS[keyof typeof SEASON_STATUS];

export const SEASON_STATUS_LABEL: Record<SeasonStatus, string> = { BEFORE_SALE: '판매 전', ON_SALE: '판매 중', ENDED: '끝남' };

export function getSeasonStatus({ onSaleFrom, endsOn }: FestivalPassSeasonValues, today: string): SeasonStatus {
  if (today > endsOn) return SEASON_STATUS.ENDED;
  return today < onSaleFrom ? SEASON_STATUS.BEFORE_SALE : SEASON_STATUS.ON_SALE;
}

/** 저장할 수 없는 이유. 서버도 같은 규칙으로 막는다 */
export function getSeasonError(values: FestivalPassSeasonValues, seasons: FestivalPassSeason[], editing: FestivalPassSeason | null): string | null {
  const { code, startsOn, endsOn, onSaleFrom, price, regularPrice, refundPolicyVersion } = values;
  if (!code.trim() || !startsOn || !endsOn || !onSaleFrom || !refundPolicyVersion.trim()) return '빈칸을 모두 채워 주세요.';
  if (startsOn > endsOn) return '종료일은 시작일보다 빠를 수 없어요.';
  if (onSaleFrom < startsOn || onSaleFrom > endsOn) return '판매 시작일은 시즌 기간 안에서 골라 주세요.';
  if (price <= 0 || regularPrice <= 0) return '가격과 정가를 적어 주세요.';
  if (regularPrice < price) return '정가는 가격보다 낮을 수 없어요.';

  const others = seasons.filter(({ id }) => id !== editing?.id);
  if (others.some((season) => season.code === code.trim())) return '같은 이름의 시즌이 있어요.';
  const overlapped = others.find((season) => season.startsOn <= endsOn && startsOn <= season.endsOn);
  if (overlapped) return `${overlapped.code} 시즌과 기간이 겹쳐요.`;

  const isNarrowed = editing !== null && (startsOn > editing.startsOn || endsOn < editing.endsOn || onSaleFrom > editing.onSaleFrom);
  if (editing?.inUse && isNarrowed) return '이미 산 주점이 있어서 기간을 줄이거나 판매 시작일을 미룰 수 없어요.';
  return null;
}

export const PASS_ADMIN_TAB = { DEPOSIT: 'deposit', HISTORY: 'history', SEASON: 'season' } as const;
export type PassAdminTab = typeof PASS_ADMIN_TAB[keyof typeof PASS_ADMIN_TAB];

export const resolvePassAdminTab = (raw: string | null): PassAdminTab => Object.values(PASS_ADMIN_TAB).find((tab) => tab === raw) ?? PASS_ADMIN_TAB.DEPOSIT;
