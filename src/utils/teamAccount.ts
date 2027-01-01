const KAKAOPAY_SEND_TO_BANK_URL = 'https://link.kakaopay.com/t/money/to/bank';

// 후원과 축제 패스 입금을 함께 받는 통장. 송금 앱 확인 화면에는 예금주 개인 이름이 뜬다. 통장을 바꾸면 여기만 고친다
export const TEAM_ACCOUNT = {
  bankName: '토스뱅크',
  bankCode: '092',
  accountNumber: '100127738116',
  holder: { name: '박지인', team: '키오스쿨 운영팀' },
} as const;

const getAmountParam = (amount?: number): Record<string, string> => (amount && amount > 0 ? { amount: String(amount) } : {});

export function buildTeamTossUrl(amount?: number): string {
  const params = new URLSearchParams({ bank: TEAM_ACCOUNT.bankName, accountNo: TEAM_ACCOUNT.accountNumber, origin: 'qr', ...getAmountParam(amount) });
  return `supertoss://send?${params.toString()}`;
}

export function buildTeamKakaoPayUrl(amount?: number): string {
  const params = new URLSearchParams({ bank_code: TEAM_ACCOUNT.bankCode, bank_account_number: TEAM_ACCOUNT.accountNumber, ...getAmountParam(amount) });
  return `${KAKAOPAY_SEND_TO_BANK_URL}?${params.toString()}`;
}
