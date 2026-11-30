import { match } from 'ts-pattern';
import { DEMO_ADMIN_TARGET, DEMO_GUEST_HINTS, DemoTarget, getDemoGuestHintKey } from '@constants/data/demo/demoMobileScenes';
import { DEMO_TABLE_NUMBER, DEMO_USER_ORDER_ID } from '@constants/data/demo/demoSeed';
import { DEMO_STEP, DemoAdminPage, DemoDevice, getDemoStep } from '@constants/data/demo/demoSteps';
import { DemoState } from './demoTypes';

interface DemoGuestInput {
  hasPayMethod: boolean;
  hasCustomerName: boolean;
}

const getTableTarget = (state: DemoState, actionTarget: DemoTarget) => {
  if (state.selectedTableNumber !== DEMO_TABLE_NUMBER) return DEMO_ADMIN_TARGET.TABLE;
  return actionTarget;
};

const getServeTarget = (state: DemoState) => {
  if (state.openedOrderId === DEMO_USER_ORDER_ID) return DEMO_ADMIN_TARGET.SERVE_BUTTON;
  return DEMO_ADMIN_TARGET.PAID_CARD;
};

const MENU_BUTTON: DemoTarget = { selector: '[aria-label="메뉴 열기"]' };

const MENU_ITEM: Record<DemoAdminPage, DemoTarget> = {
  table: { selector: '[data-demo-page="table"]' },
  orders: { selector: '[data-demo-page="orders"]' },
  stats: { selector: '[data-demo-page="stats"]' },
};

// 지금 단계와 다른 화면에 있으면 왼쪽 위 메뉴를 열고 단계 화면으로 돌아가는 길을 짚어 준다
const getWayBackTarget = (state: DemoState, stepPage: DemoAdminPage) => {
  if (!state.isSideNavOpen) return MENU_BUTTON;
  return MENU_ITEM[stepPage];
};

function getAdminTarget(state: DemoState): DemoTarget | null {
  const stepPage = getDemoStep(state.step).adminPage;
  if (state.adminPage !== stepPage) return getWayBackTarget(state, stepPage);
  return match(state.step)
    .with(DEMO_STEP.START, DEMO_STEP.END, () => getTableTarget(state, DEMO_ADMIN_TARGET.TABLE_ACTION))
    .with(DEMO_STEP.EXTEND, () => getTableTarget(state, DEMO_ADMIN_TARGET.EXTEND_BUTTON))
    .with(DEMO_STEP.PAYMENT_CHECK, () => DEMO_ADMIN_TARGET.CHECK_BUTTON)
    .with(DEMO_STEP.SERVE, () => getServeTarget(state))
    .otherwise(() => null);
}

function getGuestTarget(state: DemoState, { hasPayMethod, hasCustomerName }: DemoGuestInput): DemoTarget | null {
  const hintKey = getDemoGuestHintKey({ guestScreen: state.guestScreen, hasBasket: state.basket.length > 0, hasPayMethod, hasCustomerName });
  return DEMO_GUEST_HINTS[hintKey].tip?.target ?? null;
}

/** PC 체험에서 지금 단계에 눌러야 할 곳. 그 기기의 차례가 아니거나 누를 곳이 화면 밖 페이지에 있으면 null */
export function getDemoPulseTarget(state: DemoState, device: DemoDevice, guestInput: DemoGuestInput): DemoTarget | null {
  if (state.isFinished || getDemoStep(state.step).device !== device) return null;
  return match(device)
    .with('admin', () => getAdminTarget(state))
    .with('guest', () => getGuestTarget(state, guestInput))
    .exhaustive();
}
