import { OrderPaymentMethod, PaymentMethod, POSTPAID_PAYMENT_METHOD } from '@@types/index';

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  TOSS: '토스',
  KAKAOPAY: '카카오페이',
  BANK_TRANSFER: '계좌',
};

export const PREPAID_LABEL = '선불';
export const POSTPAID_LABEL = '후불';

// null은 기록이 없는 주문이다(송금수단 저장 전 주문, 구버전 프론트에서 온 주문, 0원 주문).
export const getPaymentMethodLabel = (paymentMethod: OrderPaymentMethod | null) => {
  if (!paymentMethod) return '—';
  if (paymentMethod === POSTPAID_PAYMENT_METHOD) return POSTPAID_LABEL;
  return PAYMENT_METHOD_LABELS[paymentMethod];
};
