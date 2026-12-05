import { Order, OrderStatus, POSTPAID_PAYMENT_METHOD } from '@@types/index';
import { ORDER_ROUTES } from '@constants/routes';

export const ORDER_VIEW = {
  ORDER: 'ORDER',
  MENU: 'MENU',
} as const;
export type OrderView = typeof ORDER_VIEW[keyof typeof ORDER_VIEW];

export const ORDER_VIEW_LABEL: Record<OrderView, string> = {
  ORDER: '주문별',
  MENU: '메뉴별',
};

export interface MenuLine {
  productId: number;
  name: string;
  quantity: number;
  amount: number;
}

export interface BillDiscount {
  id: number;
  reason: string;
  amount: number;
}

export const isPostpaidOrder = (order: Order) => order.paymentMethod === POSTPAID_PAYMENT_METHOD;

export const getAcceptButtonLabel = (order: Order) => (isPostpaidOrder(order) ? '주문 받기' : '결제 확인');

const isCountedOrder = (order: Order) => order.status !== OrderStatus.CANCELLED;

// 선불로 이미 송금한 주문은 계산서에 넣지 않는다
export const getBillOrders = (orders: Order[]) => orders.filter((order) => isCountedOrder(order) && isPostpaidOrder(order));

export const getOrdersTotal = (orders: Order[]) => orders.reduce((sum, order) => sum + order.totalPrice, 0);

export const getDiscountTotal = (discounts: BillDiscount[]) => discounts.reduce((sum, discount) => sum + discount.amount, 0);

export function summarizeMenuLines(orders: Order[]): MenuLine[] {
  const lines = new Map<number, MenuLine>();

  orders.filter(isCountedOrder).forEach((order) =>
    order.orderProducts.forEach((product) => {
      const line = lines.get(product.productId) ?? { productId: product.productId, name: product.productName, quantity: 0, amount: 0 };
      line.quantity += product.quantity;
      line.amount += product.totalPrice;
      lines.set(product.productId, line);
    }),
  );

  return [...lines.values()].sort((a, b) => b.quantity - a.quantity || b.amount - a.amount);
}

// 앞접시 같은 0원 메뉴는 계산서에서 뺀다
export const getBillMenuLines = (orders: Order[]) =>
  summarizeMenuLines(orders)
    .filter((line) => line.amount > 0)
    .sort((a, b) => b.amount - a.amount);

export const getBillPayUrl = (workspaceId: string, tableNumber: number, amount: number) => {
  const params = new URLSearchParams({ workspaceId, tableNo: String(tableNumber), amount: String(amount) });
  return `${window.location.origin}${ORDER_ROUTES.BILL_PAY}?${params.toString()}`;
};

export const getBillSummaryText = (tableNo: string | number | null) => `${tableNo}번 테이블 계산`;
