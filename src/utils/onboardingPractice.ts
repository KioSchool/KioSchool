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

export function getRunningPracticeStep(practice: OnboardingPractice | null): number {
  if (!practice || practice.status !== PRACTICE_STATUS.RUNNING) return 0;

  return practice.step;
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
 * 연습을 시작할 때 이미 열려 있던 세션(inUseSessionId)은 연습 세션으로 치지 않는다.
 * 연습 세션이 끝났을 때 주문이 들어온 뒤(3단계 이상)면 연습을 마친 것으로, 그 전이면 1단계로 돌린다.
 */
export function evaluatePractice(
  practice: OnboardingPractice,
  tableSession: OrderSession | null | undefined,
  sessionOrders: Order[] | null,
): PracticeEvaluation {
  if (practice.sessionId === null) {
    if (tableSession === undefined) return KEEP_EVALUATION;
    if (!tableSession || tableSession.id === practice.inUseSessionId) return toStep(practice, PRACTICE_STEP.START, null);

    return toStep(practice, PRACTICE_STEP.ORDER, tableSession.id);
  }

  if (tableSession !== undefined && tableSession?.id !== practice.sessionId) {
    if (practice.step >= PRACTICE_STEP.PAY) return { type: PRACTICE_EVALUATION.FINISH, sessionId: practice.sessionId };

    return { type: PRACTICE_EVALUATION.RESTART, sessionId: practice.sessionId };
  }

  if (!sessionOrders) return KEEP_EVALUATION;

  return toStep(practice, getOrderStep(sessionOrders), practice.sessionId);
}
