import { PaymentMethod } from '@@types/index';
import c7KWater from '@resources/image/donation/c7-k-water.webp';
import c8KRiceBall from '@resources/image/donation/c8-k-rice-ball.webp';
import c9KCoffee from '@resources/image/donation/c9-k-coffee.webp';

export interface DonationCopy {
  id: string;
  /** `{anchor}`를 선택 금액의 비유 대상으로 치환한다. */
  headline: string;
  story: string;
  /** 굵은 금액 뒤에 붙는 문장. `{duration}`을 선택 금액의 지속 기간으로 치환한다. */
  impact: string;
  amountAnchors: Readonly<Record<number, string>>;
  amountDurations: Readonly<Record<number, string>>;
  amountCharacters: Readonly<Record<number, string>>;
}

const AMOUNT_PLACEHOLDER = /\{amount\}/g;
const ANCHOR_PLACEHOLDER = /\{anchor\}/g;
const DURATION_PLACEHOLDER = /\{duration\}/g;
const AMOUNT_MAP_FALLBACK = 1000;

function pickAmountValue(map: Readonly<Record<number, string>>, amount: number): string {
  return map[amount] ?? map[AMOUNT_MAP_FALLBACK] ?? '';
}

export function fillDonationAmount(text: string, amount: number, copy: Pick<DonationCopy, 'amountAnchors' | 'amountDurations'>): string {
  return text
    .replace(AMOUNT_PLACEHOLDER, amount.toLocaleString())
    .replace(ANCHOR_PLACEHOLDER, pickAmountValue(copy.amountAnchors, amount))
    .replace(DURATION_PLACEHOLDER, pickAmountValue(copy.amountDurations, amount));
}

/**
 * 노출되는 변형은 이 배열에만 담는다. 배열을 바꿔 배포하는 것만으로 문구를 교체한다 (백엔드 변경 없음).
 * id는 클릭 기록·GA의 variant로 남아, 창 모양을 바꾸면 id도 바꿔 전후를 나눠 본다.
 */
export const CUSTOMER_DONATION_COPIES: readonly DonationCopy[] = [
  {
    id: 'anchor-sheet',
    headline: '{anchor} 값으로 응원하기',
    story: '키오스쿨은 학생들이 만들어서 무료로 운영해요.',
    impact: '이면 서버가 {duration} 버텨요.',
    amountAnchors: { 1000: '편의점 생수 한 병', 2000: '삼각김밥 한 개', 5000: '커피 한 잔' },
    amountDurations: { 1000: '하루', 2000: '사흘', 5000: '한 주' },
    amountCharacters: { 1000: c7KWater, 2000: c8KRiceBall, 5000: c9KCoffee },
  },
];

export const DONATION_AMOUNT_OPTIONS: readonly number[] = [1000, 2000, 5000];

export const DEFAULT_DONATION_AMOUNT = 2000;

export type DonationMethod = 'toss' | 'kakaopay';

export const DONATION_METHOD_OPTIONS: readonly DonationMethod[] = ['toss', 'kakaopay'];

export const DEFAULT_DONATION_METHOD: DonationMethod = 'toss';

// 클릭 기록·GA에는 소문자 키('toss'·'kakaopay')로 남기고, 이름·로고는 주문 결제와 같은 결제수단 스타일을 쓴다.
export const DONATION_PAY_METHOD: Record<DonationMethod, PaymentMethod.TOSS | PaymentMethod.KAKAOPAY> = {
  toss: PaymentMethod.TOSS,
  kakaopay: PaymentMethod.KAKAOPAY,
};

// 오늘 후원자가 0명일 때 카운터 줄에 대신 노출한다.
export const DONATION_COUNT_EMPTY_TEXT = '오늘의 첫 응원을 기다리고 있어요';

/**
 * orderId 기반 결정적 배정. 리렌더에 흔들리지 않고 저장소가 필요 없으며,
 * orderId가 전역 시퀀스라 변형 간 균등 분배된다.
 */
export function pickCopyVariant(orderId: string | null): DonationCopy {
  const numericId = Number(orderId);
  if (!Number.isFinite(numericId)) return CUSTOMER_DONATION_COPIES[0];
  const index = Math.abs(Math.trunc(numericId)) % CUSTOMER_DONATION_COPIES.length;
  return CUSTOMER_DONATION_COPIES[index];
}
