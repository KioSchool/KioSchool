export const FREE_TABLE_COUNT = 30;

export const FESTIVAL_PASS_CONTENT_WIDTH = 1112;

// 주점이 이보다 많으면 막대가 실처럼 가늘어져 이 개수로 줄여 그린다
export const MAX_RANK_BARS = 60;

// 비교할 주점이 이보다 적으면 서버가 등수만 주고 퍼센트는 주지 않는다
export const MIN_PEER_COUNT = 10;

export const PASS_REASON_MAX_LENGTH = 200;

export const FESTIVAL_DATE_POPOVER_WIDTH = 372;
export const MAX_OPERATING_DAYS = 7;
export const OPERATING_DAYS_RANGE = 184;

const SECOND_MS = 1000;
const MINUTE_MS = 60 * SECOND_MS;

export const HERO_FIRST_SCENE_MS = 4 * SECOND_MS;
export const HERO_INFO_STEP_MS = 1.5 * SECOND_MS;
export const RECAP_SCENE_MS = 5 * SECOND_MS;

// 입금 확인은 대개 몇 분 뒤라 처음에만 자주 묻고, 오래 켜 둔 화면은 묻지 않는다
export const DEPOSIT_POLLING = {
  FAST_INTERVAL_MS: 5 * SECOND_MS,
  FAST_UNTIL_MS: 3 * MINUTE_MS,
  SLOW_INTERVAL_MS: 30 * SECOND_MS,
  SLOW_UNTIL_MS: 10 * MINUTE_MS,
} as const;

export const RECAP_POLLING_INTERVAL_MS = 5 * SECOND_MS;
// RECAP 동영상 첫 장면의 글자와 그림이 다 나온 때
export const RECAP_PREVIEW_SECONDS = 2;

export const SETTLEMENT_SAVE_DELAY_MS = 800;

export const SETTLEMENT_LIMIT = {
  NAME_LENGTH: 50,
  UNIT_PRICE: 100_000_000,
  QUANTITY: 100_000,
  MEMO_LENGTH: 1000,
} as const;

export const SETTLEMENT_QUICK_EXPENSES = ['가스', '얼음', '현수막', '간식'] as const;
