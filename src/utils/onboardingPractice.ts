import { match } from 'ts-pattern';
import { OnboardingPractice, Order, OrderSession, OrderStatus, PRACTICE_STATUS, Table } from '@@types/index';
import {
  POSTPAID_PRACTICE_STEPS,
  PRACTICE_PAGE,
  PRACTICE_TABLE_NUMBER,
  PREPAID_PRACTICE_STEPS,
  PracticePage,
  PracticeStepCopy,
} from '@components/admin/workspace/onboarding/onboardingData';
import { getAdminOrderRealtimePath, getAdminTableRealtimePath } from '@constants/routes';

export const PRACTICE_STEP = {
  START: 1,
  ORDER: 2,
  PAY: 3,
  SERVE: 4,
  END: 5,
} as const;

export const PRACTICE_STEP_COUNT = PRACTICE_STEP.END;

export const PRACTICE_RESULT = {
  DONE: 'done',
  QUIT: 'quit',
  SKIP: 'skip',
} as const;

export const PRACTICE_EVALUATION = {
  KEEP: 'keep',
  STEP: 'step',
  FINISH: 'finish',
  RESTART: 'restart',
} as const;

export type PracticeEvaluation =
  | { type: typeof PRACTICE_EVALUATION.KEEP }
  | { type: typeof PRACTICE_EVALUATION.STEP; step: number; sessionId: number | null }
  | { type: typeof PRACTICE_EVALUATION.FINISH; sessionId: number }
  | { type: typeof PRACTICE_EVALUATION.RESTART; sessionId: number };

const KEEP_EVALUATION: PracticeEvaluation = { type: PRACTICE_EVALUATION.KEEP };

export function getPracticeSteps(isPostpaid: boolean): PracticeStepCopy[] {
  return match(isPostpaid)
    .with(true, () => POSTPAID_PRACTICE_STEPS)
    .otherwise(() => PREPAID_PRACTICE_STEPS);
}

export function getPracticePagePath(page: PracticePage, workspaceId: string | number) {
  if (page === PRACTICE_PAGE.ORDER) return getAdminOrderRealtimePath(workspaceId);

  return `${getAdminTableRealtimePath(workspaceId)}?tableNo=${PRACTICE_TABLE_NUMBER}`;
}

// 연습 시작을 누르고 사용 시작까지 걸리는 시간보다 넉넉히 잡는다. 이보다 오래 1단계에 멈춘 기기가 축제 날 연 세션을 연습으로 잡지 않게 한다.
export const PRACTICE_IDLE_LIMIT_MS = 30 * 60 * 1000;

function isIdlePractice(practice: OnboardingPractice, now: number): boolean {
  if (practice.sessionId !== null) return false;

  const idleMs = now - practice.updatedAt;
  // updatedAt이 생기기 전 기록은 NaN이 되어 오래된 연습으로 본다
  return !Number.isFinite(idleMs) || idleMs > PRACTICE_IDLE_LIMIT_MS;
}

export function getRunningPracticeStep(practice: OnboardingPractice | null, now = Date.now()): number {
  if (!practice || practice.status !== PRACTICE_STATUS.RUNNING) return 0;
  if (isIdlePractice(practice, now)) return 0;

  return practice.step;
}

export function isPracticeSessionOf(practice: OnboardingPractice | null, sessionId: number | undefined): boolean {
  return getRunningPracticeStep(practice) > 0 && sessionId !== undefined && practice?.sessionId === sessionId;
}

export function isPracticeStepOrderOf(practice: OnboardingPractice | null, order: Order, step: number): boolean {
  return getRunningPracticeStep(practice) === step && isPracticeSessionOf(practice, order.orderSession?.id);
}

export function getPracticeTable(tables: Table[]): Table | undefined {
  return tables.find((table) => table.tableNumber === PRACTICE_TABLE_NUMBER);
}

// 테이블 목록을 아직 못 받았으면 undefined(모름), 받았는데 사용 중이 아니면 null
export function getPracticeTableSession(tables: Table[]): OrderSession | null | undefined {
  if (tables.length === 0) return undefined;

  return getPracticeTable(tables)?.orderSession ?? null;
}

export function getLiveOrders(orders: Order[]): Order[] {
  return orders.filter((order) => order.status !== OrderStatus.CANCELLED);
}

function getOrderStep(orders: Order[]): number {
  const liveOrders = getLiveOrders(orders);

  if (liveOrders.length === 0) return PRACTICE_STEP.ORDER;
  if (liveOrders.some((order) => order.status === OrderStatus.NOT_PAID)) return PRACTICE_STEP.PAY;
  if (liveOrders.some((order) => order.status === OrderStatus.PAID)) return PRACTICE_STEP.SERVE;

  return PRACTICE_STEP.END;
}

function toStep(practice: OnboardingPractice, step: number, sessionId: number | null): PracticeEvaluation {
  if (practice.step === step && practice.sessionId === sessionId) return KEEP_EVALUATION;

  return { type: PRACTICE_EVALUATION.STEP, step, sessionId };
}

/**
 * 운영 연습 단계는 1번 테이블과 연습 세션 주문의 실제 상태로 정한다.
 * 1단계에서는 이 기기에서 '사용 시작'으로 연 세션(pendingSessionId)만 연습 세션으로 잡는다. 다른 기기나 손님이 연 세션은 잡지 않는다.
 * 연습 세션이 끝났을 때 주문이 들어온 뒤(3단계 이상)면 연습을 마친 것으로, 그 전이면 1단계로 돌린다.
 */
export function evaluatePractice(
  practice: OnboardingPractice,
  tableSession: OrderSession | null | undefined,
  sessionOrders: Order[] | null,
): PracticeEvaluation {
  if (practice.sessionId === null) {
    if (tableSession && tableSession.id === practice.pendingSessionId) return toStep(practice, PRACTICE_STEP.ORDER, tableSession.id);

    return KEEP_EVALUATION;
  }

  if (tableSession !== undefined && tableSession?.id !== practice.sessionId) {
    if (practice.step >= PRACTICE_STEP.PAY) return { type: PRACTICE_EVALUATION.FINISH, sessionId: practice.sessionId };

    return { type: PRACTICE_EVALUATION.RESTART, sessionId: practice.sessionId };
  }

  if (!sessionOrders) return KEEP_EVALUATION;

  return toStep(practice, getOrderStep(sessionOrders), practice.sessionId);
}
