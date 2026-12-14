import { match } from 'ts-pattern';
import { formatCurrency } from '@utils/formatNumber';

export type DonationClickAxis = 'amount' | 'method' | 'variant' | 'noteIndex';

export const DONATION_CLICK_AXIS_LABEL: Record<DonationClickAxis, string> = {
  amount: '금액',
  method: '송금 수단',
  variant: '후원 창',
  noteIndex: '안내 문구 (가운데 창)',
};

export const DONATION_METHOD_LABEL: Record<string, string> = {
  toss: '토스',
  kakaopay: '카카오페이',
  account: '계좌이체',
};

// 클릭 기록의 variant. 창 모양을 바꿀 때 id를 바꿔 전후를 나눠 본다.
const DONATION_VARIANT_LABEL: Record<string, string> = {
  anchor: '가운데 창',
  'anchor-sheet': '아래 창',
};

const UNRECORDED_LABEL = '미기록';
// 예전 계좌이체는 손님이 뱅킹 앱에서 금액을 직접 입력해 amount가 null로 기록됐다.
const UNKNOWN_AMOUNT_LABEL = '계좌이체 (금액 알 수 없음)';
// 예전 창에서 orderId로 돌려 보이던 문구. 지난 클릭의 noteIndex 라벨로만 쓴다.
const DONATION_NOTE_MESSAGES: readonly string[] = ['무료 주문 앱 키오스쿨이 멈추지 않고 돌아가도록', '대학 축제를 더 편하게!', '보내주신 마음은'];

function resolveNoteLabel(key: string): string {
  const index = Number(key);
  const message = DONATION_NOTE_MESSAGES[index];
  if (!message) return `문구 ${index + 1}`;
  return `문구 ${index + 1} · ${message}`;
}

function resolveMethodLabel(key: string): string {
  if (key in DONATION_METHOD_LABEL) return DONATION_METHOD_LABEL[key];
  return key;
}

function resolveVariantLabel(key: string): string {
  if (key in DONATION_VARIANT_LABEL) return DONATION_VARIANT_LABEL[key];
  return key;
}

export function resolveDonationMethodLabel(method: string | null): string {
  if (method === null) return UNRECORDED_LABEL;
  return resolveMethodLabel(method);
}

const TIME_START_INDEX = 11;
const HOUR_END_INDEX = 13;
const TIME_END_INDEX = 16;
const BUSINESS_DAY_START_HOUR = 9;
const NEXT_DAY_SUFFIX = ' (익일)';

// 서버 LocalDateTime은 오프셋 없는 KST라 Date로 파싱하지 않고 HH:mm을 그대로 잘라 쓴다.
export function formatDonationClickTime(createdAt: string | null): string {
  if (!createdAt) return '-';
  const time = createdAt.slice(TIME_START_INDEX, TIME_END_INDEX);
  const hour = Number(createdAt.slice(TIME_START_INDEX, HOUR_END_INDEX));
  return hour < BUSINESS_DAY_START_HOUR ? `${time}${NEXT_DAY_SUFFIX}` : time;
}

export function resolveDonationClickBucketLabel(axis: DonationClickAxis, key: string | null): string {
  if (key === null && axis === 'amount') return UNKNOWN_AMOUNT_LABEL;
  if (key === null) return UNRECORDED_LABEL;
  return match(axis)
    .with('amount', () => formatCurrency(Number(key)))
    .with('method', () => resolveMethodLabel(key))
    .with('variant', () => resolveVariantLabel(key))
    .with('noteIndex', () => resolveNoteLabel(key))
    .exhaustive();
}
