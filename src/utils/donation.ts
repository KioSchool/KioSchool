import { DONATION_COUNT_EMPTY_TEXT } from '@constants/data/customerDonationCopy';

export const MIN_DONATION_AMOUNT = 1000;

// todayCount가 null이면(조회 실패·미해결) 아무것도 그리지 않는다 — 추측하지 않는다.
export function resolveDonationCountText(todayCount: number | null): string | null {
  if (todayCount == null) return null;
  if (todayCount === 0) return DONATION_COUNT_EMPTY_TEXT;
  return `오늘 ${todayCount}명이 응원해줬어요`;
}

// 감사 화면 카운트 문구.
// 방금 후원(justDonated): rank는 그 POST 응답값 = 오늘 내 후원 순번. 그 시점의 사실이라 이후로 안 변한다.
// 재진입(recap): 순번은 더 이상 신뢰할 수 없다. 서수를 버리고 지금까지 오늘 함께한 총 후원자 수만 보여준다.
export interface ThanksCountParts {
  prefix: string;
  count: number | null;
  suffix: string;
}

export interface ThanksCountInput {
  justDonated: boolean;
  rank: number | null;
  todayCount: number | null;
}

export function resolveThanksCount({ justDonated, rank, todayCount }: ThanksCountInput): ThanksCountParts | null {
  if (justDonated) {
    if (rank == null) return null;
    if (rank <= 1) return { prefix: '오늘 ', count: null, suffix: '첫 번째 후원자님이에요' };
    return { prefix: '오늘 ', count: rank, suffix: '번째 후원자님이에요' };
  }
  if (todayCount == null || todayCount <= 0) return null;
  return { prefix: '오늘 ', count: todayCount, suffix: '명이 함께하고 있어요' };
}

const DONATION_BANK_NAME = '토스뱅크';
const DONATION_BANK_CODE = '092';
const DONATION_ACCOUNT_NO = '100127738116';
// 송금 앱 확인 화면에는 예금주 개인 이름이 뜬다. 통장을 바꾸면 계좌번호와 같이 고친다.
export const DONATION_ACCOUNT_HOLDER = { name: '박지인', team: '키오스쿨 운영팀' } as const;
const KAKAOPAY_SEND_TO_BANK_URL = 'https://link.kakaopay.com/t/money/to/bank';

export function buildDonationTossUrl(amount?: number): string {
  const params = new URLSearchParams();
  params.set('bank', DONATION_BANK_NAME);
  params.set('accountNo', DONATION_ACCOUNT_NO);
  params.set('origin', 'qr');
  if (amount && amount > 0) {
    params.set('amount', String(amount));
  }
  return `supertoss://send?${params.toString()}`;
}

// 토스 딥링크와 같은 계좌. 금액은 usePayAppPopup이 &amount=로 붙인다.
export function buildDonationKakaoPayUrl(): string {
  const params = new URLSearchParams();
  params.set('bank_code', DONATION_BANK_CODE);
  params.set('bank_account_number', DONATION_ACCOUNT_NO);
  return `${KAKAOPAY_SEND_TO_BANK_URL}?${params.toString()}`;
}
