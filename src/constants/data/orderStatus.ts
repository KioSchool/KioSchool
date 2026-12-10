import { OrderPaymentMethod, OrderStatus, POSTPAID_PAYMENT_METHOD } from '@@types/index';
import { Color } from '@resources/colors';

export const STATUS_LABELS: Record<OrderStatus, string> = {
  NOT_PAID: '미결제',
  PAID: '결제완료',
  SERVED: '서빙완료',
  CANCELLED: '취소',
};

export const USER_STATUS_LABELS: Record<OrderStatus, string> = {
  NOT_PAID: '입금 대기중',
  PAID: '조리중',
  SERVED: '서빙완료',
  CANCELLED: '주문 취소',
};

// 후불 주문은 운영진이 '결제 완료'를 주문 접수로 누르므로 손님에게 입금 안내를 보이지 않는다
export const POSTPAID_USER_STATUS_LABELS: Record<OrderStatus, string> = {
  ...USER_STATUS_LABELS,
  NOT_PAID: '주문 확인중',
};

export const getUserStatusLabels = (paymentMethod: OrderPaymentMethod | null) => {
  if (paymentMethod === POSTPAID_PAYMENT_METHOD) return POSTPAID_USER_STATUS_LABELS;
  return USER_STATUS_LABELS;
};

export const STATUS_PALETTE: Record<OrderStatus, { bg: string; text: string; lineThrough?: boolean }> = {
  NOT_PAID: { bg: Color.LIGHT_RED, text: Color.RED },
  PAID: { bg: Color.KIO_ORANGE_FAINT, text: Color.KIO_ORANGE_DARK },
  SERVED: { bg: Color.GREEN_FAINT, text: Color.GREEN },
  CANCELLED: { bg: '#F0F0F0', text: Color.GREY, lineThrough: true },
};

export const ORDER_STATUSES: OrderStatus[] = [OrderStatus.NOT_PAID, OrderStatus.PAID, OrderStatus.SERVED, OrderStatus.CANCELLED];
