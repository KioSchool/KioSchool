import { DEMO_MOBILE_DEFAULT_CUSTOMER_NAME } from '@constants/data/demo/demoMobileScenes';
import { DEMO_TABLE_NUMBER } from '@constants/data/demo/demoSeed';
import { formatRemainingTime } from '@utils/formatDate';
import { DemoState } from './demoTypes';

export type DemoTextValues = Record<string, string>;

/** 문구 안의 {name}처럼 중괄호로 둘러싼 이름을 값으로 바꾼다. 값이 없는 이름은 그대로 둔다 */
export function fillDemoText(template: string, values: DemoTextValues) {
  return template.replace(/\{(\w+)\}/g, (whole, key: string) => values[key] ?? whole);
}

export function getDemoTextValues(state: DemoState): DemoTextValues {
  const userOrder = state.orders.find((order) => order.id === state.guestOrderId);
  const table = state.tables.find((candidate) => candidate.tableNumber === DEMO_TABLE_NUMBER);
  return {
    name: userOrder?.customerName ?? DEMO_MOBILE_DEFAULT_CUSTOMER_NAME,
    amount: (userOrder?.totalPrice ?? 0).toLocaleString(),
    remaining: formatRemainingTime(table?.orderSession?.expectedEndAt),
  };
}
