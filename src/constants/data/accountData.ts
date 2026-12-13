export const ACCOUNT_INFO = {
  HOLDER_LABEL: '예금주',
} as const;

export const ACCOUNT_REGISTER_RESULT = {
  TITLE: '계좌 등록이 완료되었습니다.',
  CONFIRM_HINT: '본인 계좌가 맞는지 확인해주세요. 손님에게 이 예금주명이 표시됩니다.',
} as const;

export const ACCOUNT_MODAL = {
  TITLE: '계좌 등록',
  SUBTITLE: '*편집 중 창을 닫지 마세요',
} as const;

export const ACCOUNT_REGISTER_PAY_APP_HINT = '등록하면 토스·카카오페이 송금도 함께 켜져요';

export const ACCOUNT_HOLDER_MANUAL = {
  LABEL: '예금주명',
  PLACEHOLDER: '통장에 적힌 예금주명',
  NOTICE_TITLE: '지금은 예금주를 자동으로 확인할 수 없어요.',
  NOTICE_DESCRIPTION: '통장이나 은행 앱에 나온 예금주명을 그대로 적어 주세요.',
  EMPTY_ALERT: '예금주명을 입력해주세요.',
  MAX_LENGTH: 30,
} as const;
