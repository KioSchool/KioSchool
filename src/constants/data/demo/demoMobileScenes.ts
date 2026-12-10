import { DemoGuestScreen } from '@utils/demo/demoTypes';
import { DEMO_TABLE_NUMBER, DEMO_USER_ORDER_ID } from './demoSeed';
import { DEMO_STEP, DemoAdminPage, DemoDevice } from './demoSteps';

/** 화면 안에서 찾을 요소. text는 글자 전체가 같은 요소, textIncludes는 글자에 들어 있는 요소 */
export interface DemoTarget {
  selector: string;
  text?: string;
  textIncludes?: string;
}

export type DemoTipDot = 'center' | 'edge' | 'none';

/** inside는 대상 오른쪽 위 안쪽에 붙는 배지(꼬리 없음). 대상 둘레에 말풍선을 둘 자리가 없을 때 쓴다 */
export type DemoTipSide = 'top' | 'bottom' | 'inside';

/** 말풍선. label의 {name}·{amount}·{remaining}은 체험 상태 값으로 바뀐다 */
export interface DemoTip {
  target: DemoTarget;
  label: string;
  side: DemoTipSide;
  dot: DemoTipDot;
}

export interface DemoPlayCut {
  atMs: number;
  device: DemoDevice;
  stripTitle: string;
  caption: string;
  tip?: DemoTip;
}

export interface DemoPlayEvent {
  atMs: number;
  kind: 'press' | 'scroll';
  target: DemoTarget;
  scrollTop?: number;
}

export interface DemoPlayScene {
  sceneNumber: number;
  titleLines: string[];
  adminPage: DemoAdminPage;
  startStep: number;
  endStep: number;
  durationMs: number;
  nextLabel: string;
  cuts: DemoPlayCut[];
  events: DemoPlayEvent[];
}

export type DemoGuestHintKey = 'menu' | 'menuWithBasket' | 'basket' | 'payMethod' | 'payName' | 'paySend' | 'wait';

export const DEMO_MOBILE_SCENE_COUNT = 5;

export const DEMO_MOBILE_INTRO = {
  eyebrow: '1분 체험',
  titleLines: ['축제 날 밤,', `${DEMO_TABLE_NUMBER}번 테이블에`, '손님이 앉았어요'],
  description: '손님 주문은 직접 해 보고, 운영진 화면은 자동으로 재생됩니다. 실제 주문이나 송금은 발생하지 않습니다.',
  chips: ['직접 해 보기 2장면', '자동 재생 3장면'],
  button: '손님이 되어 주문하기',
};

export const DEMO_GUEST_STRIP_TITLE: Record<number, string> = {
  1: '어묵탕을 담고 주문해 보세요',
  2: '송금 수단을 골라 보내 보세요',
};

const ORDER_BUTTON: DemoTarget = { selector: 'button', textIncludes: '장바구니' };
const PAY_APP_LINE = '받는 계좌와 금액이 채워진 채로 토스·카카오페이가 열립니다.';

export const DEMO_GUEST_HINTS: Record<DemoGuestHintKey, { line: string; tip?: DemoTip }> = {
  menu: {
    line: '손님은 앱 설치나 가입 없이 QR만 찍으면 이 화면에서 주문합니다.',
    tip: { target: { selector: '[aria-label="어묵탕 더 담기"]' }, label: '눌러서 담아요', side: 'top', dot: 'center' },
  },
  menuWithBasket: {
    line: '품절된 메뉴는 손님 화면에 품절로 표시됩니다.',
    tip: { target: ORDER_BUTTON, label: '장바구니 보기', side: 'top', dot: 'edge' },
  },
  basket: {
    line: '주문에는 테이블 번호가 붙어서 운영진에게 갑니다.',
    tip: { target: { selector: 'button', textIncludes: '주문하기' }, label: '주문하기', side: 'top', dot: 'edge' },
  },
  payMethod: {
    line: '토스·카카오페이·계좌이체 중 손님이 편한 수단으로 보냅니다.',
    tip: { target: { selector: '[role="radio"]', textIncludes: '토스' }, label: '토스 고르기', side: 'top', dot: 'center' },
  },
  payName: {
    line: PAY_APP_LINE,
    tip: { target: { selector: '[data-guest-screen="pay"] input' }, label: '보내는 분 이름 적기', side: 'top', dot: 'edge' },
  },
  paySend: {
    line: PAY_APP_LINE,
    tip: { target: { selector: 'button', textIncludes: '보내기' }, label: '실제로 송금되지는 않아요', side: 'top', dot: 'edge' },
  },
  wait: {
    line: '송금하면 손님 폰은 입금 확인을 기다리는 화면이 됩니다.',
  },
};

interface DemoGuestHintState {
  guestScreen: DemoGuestScreen;
  hasBasket: boolean;
  hasPayMethod: boolean;
  hasCustomerName: boolean;
}

export const getDemoGuestHintKey = ({ guestScreen, hasBasket, hasPayMethod, hasCustomerName }: DemoGuestHintState): DemoGuestHintKey => {
  if (guestScreen === 'basket') return 'basket';
  if (guestScreen === 'pay' && !hasPayMethod) return 'payMethod';
  if (guestScreen === 'pay' && !hasCustomerName) return 'payName';
  if (guestScreen === 'pay') return 'paySend';
  if (guestScreen === 'menu' && hasBasket) return 'menuWithBasket';
  if (guestScreen === 'menu') return 'menu';
  return 'wait';
};

export const DEMO_MOBILE_DEFAULT_CUSTOMER_NAME = '서아영';

const ORDERS_STRIP = '그사이 운영진 노트북에서는';
const ORDER_CARD: DemoTarget = { selector: `[data-demo-status="NOT_PAID"] [data-demo-order="${DEMO_USER_ORDER_ID}"]` };
const CHECK_BUTTON: DemoTarget = { selector: `[data-demo-focus="order-check-${DEMO_USER_ORDER_ID}"]` };
const PAID_CARD: DemoTarget = { selector: `[data-demo-focus="order-paid-${DEMO_USER_ORDER_ID}"]` };
const SERVED_CARD: DemoTarget = { selector: `[data-demo-status="SERVED"] [data-demo-order="${DEMO_USER_ORDER_ID}"]` };
const PAID_CARD_BODY: DemoTarget = { selector: `[data-demo-focus="order-paid-${DEMO_USER_ORDER_ID}"] > :first-child` };
const SERVE_BUTTON: DemoTarget = { selector: '[data-demo-modal] button', text: '서빙 완료' };
const SERVE_CAPTION = '서빙을 마치면 서빙 완료로 넘깁니다.';
const TABLE_CARD: DemoTarget = { selector: `[data-demo-table="${DEMO_TABLE_NUMBER}"]` };
const TABLE_CARD_BODY: DemoTarget = { selector: `[data-demo-table="${DEMO_TABLE_NUMBER}"] > :first-child` };
const TABLE_TIME_CAPTION = '테이블마다 남은 시간이 나옵니다.';
const EXTEND_BUTTON: DemoTarget = { selector: `[data-demo-focus="table-${DEMO_TABLE_NUMBER}-extend"] button`, text: '증가' };
const REMAINING_TIME: DemoTarget = { selector: '*', textIncludes: '분 남음' };
const END_BUTTON: DemoTarget = { selector: `[data-demo-focus="table-${DEMO_TABLE_NUMBER}-action"]` };
const END_CONFIRM_BUTTON: DemoTarget = { selector: 'button', text: '종료' };
const END_CAPTION = '손님이 나가면 사용 종료로 테이블을 비웁니다.';
const SHEET_CLOSE_BUTTON: DemoTarget = { selector: '[aria-label="테이블 상세 닫기"]' };
const CLOSING_STRIP = '축제가 끝나면';

/** PC 체험에서 지금 누를 곳을 표시할 때도 같은 대상을 쓴다. TABLE_ACTION은 7번 테이블의 사용 시작·사용 종료 버튼 */
export const DEMO_ADMIN_TARGET: Record<'TABLE' | 'TABLE_ACTION' | 'EXTEND_BUTTON' | 'CHECK_BUTTON' | 'PAID_CARD' | 'SERVE_BUTTON', DemoTarget> = {
  TABLE: { selector: `[data-demo-focus="table-${DEMO_TABLE_NUMBER}"]` },
  TABLE_ACTION: END_BUTTON,
  EXTEND_BUTTON,
  CHECK_BUTTON,
  PAID_CARD,
  SERVE_BUTTON,
};

export const DEMO_PLAY_SCENES: DemoPlayScene[] = [
  {
    sceneNumber: 3,
    titleLines: ['방금 넣은 주문이', '바로 들어와요'],
    adminPage: 'orders',
    startStep: DEMO_STEP.PAYMENT_CHECK,
    endStep: DEMO_STEP.EXTEND,
    durationMs: 21500,
    nextLabel: '다음 장면',
    cuts: [
      {
        atMs: 0,
        device: 'admin',
        stripTitle: ORDERS_STRIP,
        caption: '{name} 님 주문이 새로고침 없이 바로 들어옵니다.',
        tip: { target: ORDER_CARD, label: '방금 넣은 주문', side: 'bottom', dot: 'none' },
      },
      {
        atMs: 4000,
        device: 'admin',
        stripTitle: ORDERS_STRIP,
        caption: "입금이 들어오면 '결제 확인' 버튼 한 번으로 끝납니다.",
        tip: { target: CHECK_BUTTON, label: '한 번 누르면 입금 확인', side: 'bottom', dot: 'edge' },
      },
      {
        atMs: 6500,
        device: 'admin',
        stripTitle: ORDERS_STRIP,
        caption: '확인한 주문은 결제 완료 줄로 넘어갑니다.',
        tip: { target: PAID_CARD, label: '결제 완료로 넘어왔어요', side: 'bottom', dot: 'none' },
      },
      {
        atMs: 9800,
        device: 'guest',
        stripTitle: '그사이 손님 폰에서는',
        caption: '손님 폰의 주문 상태도 조리중으로 바뀝니다.',
        tip: { target: { selector: '[data-guest-screen="complete"] *', text: '조리중' }, label: '조리중으로 바뀌었어요', side: 'top', dot: 'none' },
      },
      {
        atMs: 13500,
        device: 'admin',
        stripTitle: ORDERS_STRIP,
        caption: SERVE_CAPTION,
        tip: { target: PAID_CARD, label: '주문 열기', side: 'bottom', dot: 'center' },
      },
      {
        atMs: 15500,
        device: 'admin',
        stripTitle: ORDERS_STRIP,
        caption: SERVE_CAPTION,
        tip: { target: SERVE_BUTTON, label: '서빙 완료', side: 'top', dot: 'edge' },
      },
      {
        atMs: 17800,
        device: 'admin',
        stripTitle: ORDERS_STRIP,
        caption: '서빙을 마친 주문은 서빙 완료 줄로 넘어갑니다.',
        tip: { target: SERVED_CARD, label: '서빙 완료로 넘어왔어요', side: 'bottom', dot: 'none' },
      },
    ],
    events: [
      { atMs: 6500, kind: 'press', target: CHECK_BUTTON },
      { atMs: 15500, kind: 'press', target: PAID_CARD_BODY },
      { atMs: 17800, kind: 'press', target: SERVE_BUTTON },
    ],
  },
  {
    sceneNumber: 4,
    titleLines: ['테이블마다', '남은 시간이 보여요'],
    adminPage: 'table',
    startStep: DEMO_STEP.EXTEND,
    endStep: DEMO_STEP.CLOSING,
    durationMs: 19000,
    nextLabel: '다음 장면',
    cuts: [
      {
        atMs: 0,
        device: 'admin',
        stripTitle: '손님이 더 있고 싶다면',
        caption: TABLE_TIME_CAPTION,
        tip: { target: TABLE_CARD, label: `${DEMO_TABLE_NUMBER}번 테이블 · {remaining}`, side: 'bottom', dot: 'none' },
      },
      {
        atMs: 3500,
        device: 'admin',
        stripTitle: '손님이 더 있고 싶다면',
        caption: TABLE_TIME_CAPTION,
        tip: { target: TABLE_CARD, label: `${DEMO_TABLE_NUMBER}번 테이블 열기`, side: 'bottom', dot: 'center' },
      },
      {
        atMs: 5500,
        device: 'admin',
        stripTitle: '손님이 더 있고 싶다면',
        caption: '더 있고 싶다는 손님은 버튼 한 번으로 늘립니다.',
        tip: { target: EXTEND_BUTTON, label: '시간 늘리기', side: 'top', dot: 'edge' },
      },
      {
        atMs: 8000,
        device: 'admin',
        stripTitle: '손님이 더 있고 싶다면',
        caption: '누르는 즉시 남은 시간이 늘어납니다.',
        tip: { target: REMAINING_TIME, label: '{remaining}으로 늘었어요', side: 'bottom', dot: 'none' },
      },
      {
        atMs: 11000,
        device: 'admin',
        stripTitle: '손님이 나가면',
        caption: END_CAPTION,
        tip: { target: END_BUTTON, label: '사용 종료', side: 'top', dot: 'edge' },
      },
      {
        atMs: 13000,
        device: 'admin',
        stripTitle: '손님이 나가면',
        caption: END_CAPTION,
        tip: { target: END_CONFIRM_BUTTON, label: '사용 종료', side: 'bottom', dot: 'edge' },
      },
      {
        atMs: 15300,
        device: 'admin',
        stripTitle: '손님이 나가면',
        caption: '비운 테이블은 바로 다음 손님을 받을 수 있습니다.',
        tip: { target: TABLE_CARD, label: `${DEMO_TABLE_NUMBER}번 테이블이 비었어요`, side: 'bottom', dot: 'none' },
      },
    ],
    events: [
      { atMs: 5500, kind: 'press', target: TABLE_CARD_BODY },
      { atMs: 8000, kind: 'press', target: EXTEND_BUTTON },
      { atMs: 13000, kind: 'press', target: END_BUTTON },
      { atMs: 15300, kind: 'press', target: END_CONFIRM_BUTTON },
      { atMs: 15400, kind: 'press', target: SHEET_CLOSE_BUTTON },
    ],
  },
  {
    sceneNumber: 5,
    titleLines: ['문 닫으면', '매출이 정리돼 있어요'],
    adminPage: 'stats',
    startStep: DEMO_STEP.CLOSING,
    endStep: DEMO_STEP.CLOSING,
    durationMs: 11000,
    nextLabel: '끝까지 봤어요',
    cuts: [
      {
        atMs: 0,
        device: 'admin',
        stripTitle: CLOSING_STRIP,
        caption: '오늘 매출에 방금 넣은 {amount}원도 더해져 있습니다.',
      },
      {
        atMs: 5500,
        device: 'admin',
        stripTitle: CLOSING_STRIP,
        caption: '결제 수단별 비율과 시간대별 매출도 한눈에 봅니다.',
      },
    ],
    events: [{ atMs: 5800, kind: 'scroll', target: { selector: '[data-demo-admin-scroll]' }, scrollTop: 280 }],
  },
];

export const getDemoPlayScene = (sceneNumber: number) => DEMO_PLAY_SCENES.find((scene) => scene.sceneNumber === sceneNumber);

/** 바로 앞 장면이 시작하는 단계와 그 재생 장면 번호. 손님 장면 n은 n+1단계에서 시작하고, 1장면 앞은 처음 화면(1단계) */
export const getDemoMobilePreviousScene = (sceneNumber: number) => {
  const previous = sceneNumber - 1;
  const playScene = getDemoPlayScene(previous);
  if (playScene) return { step: playScene.startStep, playSceneNumber: previous };
  return { step: previous + 1, playSceneNumber: null };
};

/** 단계 번호가 속한 재생 장면(4·5단계 → 3, 6·7단계 → 4, 8단계 → 5). 손님 단계면 null */
export const getDemoPlaySceneNumberForStep = (step: number) => {
  const scene = [...DEMO_PLAY_SCENES].reverse().find((candidate) => step >= candidate.startStep);
  return scene?.sceneNumber ?? null;
};

const MS_PER_SECOND = 1000;

const ROUND_TO_SECONDS = 10;

export const DEMO_PLAY_TOTAL_SECONDS =
  Math.round(DEMO_PLAY_SCENES.reduce((sum, scene) => sum + scene.durationMs, 0) / MS_PER_SECOND / ROUND_TO_SECONDS) * ROUND_TO_SECONDS;

export const DEMO_BRIDGE = {
  badge: '주문 완료',
  title: '주문이 운영진에게 갔어요',
  description: '운영진 노트북에서 주문이 어떻게 처리되는지 이어서 보여 드립니다.',
  rows: [
    { name: '주문 처리', description: '입금 확인과 서빙' },
    { name: '테이블 시간', description: '시간 연장과 사용 종료' },
    { name: '마감', description: '오늘 매출 정리' },
  ],
  button: `이어서 보기 · 약 ${DEMO_PLAY_TOTAL_SECONDS}초`,
};

export const DEMO_MOBILE_END = {
  eyebrow: '1분 체험 끝',
  titleLines: ['이번 축제,', '키오스쿨과 함께하세요'],
  description: '지금 본 기능은 별도 비용 없이 쓸 수 있습니다.',
  preparationTitle: '준비물은 이것뿐이에요',
  pcTitle: '가입과 주점 관리는 PC에서 해요',
  pcDescription: '링크를 보내 두면 노트북이나 태블릿에서 바로 이어서 시작할 수 있습니다.',
  restart: '다시 보기',
  caseIndex: 2,
  statCount: 3,
};
