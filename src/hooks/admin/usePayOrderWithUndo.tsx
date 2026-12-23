import { Id, toast } from 'react-toastify';
import { Order } from '@@types/index';
import { GA_EVENT, ORDER_EVENT_LOCATION } from '@constants/analytics';
import { trackEvent } from '@utils/analytics';
import useAdminOrder from '@hooks/admin/useAdminOrder';
import PayUndoToast from '@components/admin/order/realtime/PayUndoToast';
import { isPostpaidOrder } from '@utils/tableBill';

const PAY_UNDO_TOAST_ID_PREFIX = 'order-pay-undo';
// 가을 시즌 결제 확인 되돌림의 42%가 10초 안에 일어났다
const PAY_UNDO_TOAST_MS = 10_000;
const MS_PER_SECOND = 1000;

// react-toastify는 같은 toastId가 닫히는 애니메이션 중이면 새 토스트를 무시한다. 그래서 매번 새 id를 주고 직전 것만 닫는다
let currentPayUndoToastId: Id | null = null;

const getConfirmMessage = (order: Order) => {
  if (isPostpaidOrder(order)) return `${order.tableNumber}번 테이블 주문을 받았어요`;
  return `${order.tableNumber}번 ${order.customerName} 결제 확인`;
};

export function dismissPayUndoToast() {
  if (currentPayUndoToastId === null) return;

  toast.dismiss(currentPayUndoToastId);
  currentPayUndoToastId = null;
}

function usePayOrderWithUndo(workspaceId: string | undefined) {
  const { payOrder, refundOrder } = useAdminOrder(workspaceId);

  const confirmPayment = async (order: Order) => {
    const isPaid = await payOrder(order.id);
    if (!isPaid) return;

    // 후불 주문의 '주문 받기'도 같은 이벤트로 잡히므로, 결제 확인 데이터와 나눠 볼 수 있게 후불 여부를 싣는다
    const isPostpaid = isPostpaidOrder(order);
    trackEvent(GA_EVENT.ORDER_PAY_CONFIRM, { workspace_id: workspaceId, location: ORDER_EVENT_LOCATION.CARD_BUTTON, is_postpaid: isPostpaid });
    const confirmedAt = Date.now();

    if (currentPayUndoToastId !== null) toast.dismiss(currentPayUndoToastId);
    const toastId = `${PAY_UNDO_TOAST_ID_PREFIX}-${order.id}-${Date.now()}`;
    currentPayUndoToastId = toastId;

    const handleUndo = async () => {
      toast.dismiss(toastId);
      const isRefunded = await refundOrder(order.id);
      if (!isRefunded) return;

      trackEvent(GA_EVENT.ORDER_PAY_UNDO, {
        workspace_id: workspaceId,
        seconds_since_confirm: Math.round((Date.now() - confirmedAt) / MS_PER_SECOND),
        is_postpaid: isPostpaid,
      });
    };

    toast.success(<PayUndoToast message={getConfirmMessage(order)} onUndo={handleUndo} />, {
      toastId,
      autoClose: PAY_UNDO_TOAST_MS,
      closeOnClick: false,
    });
  };

  return { confirmPayment };
}

export default usePayOrderWithUndo;
