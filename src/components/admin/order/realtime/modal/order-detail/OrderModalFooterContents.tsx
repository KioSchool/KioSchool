import styled from '@emotion/styled';
import { useParams } from 'react-router-dom';
import { useAtomValue } from 'jotai';
import { Order, OrderStatus } from '@@types/index';
import useAdminOrder from '@hooks/admin/useAdminOrder';
import usePracticeStepOrder from '@hooks/admin/usePracticeStepOrder';
import { rowFlex } from '@styles/flexStyles';
import { orderModalReadOnlyAtom } from '@jotai/atoms';
import NewCommonButton from '@components/common/button/NewCommonButton';
import OnboardingActionHighlight from '@components/admin/order/table-manage/common/OnboardingActionHighlight';
import { GA_EVENT, ORDER_EVENT_LOCATION } from '@constants/analytics';
import { trackEvent } from '@utils/analytics';
import { getAcceptButtonLabel } from '@utils/tableBill';
import { PRACTICE_STEP } from '@utils/onboardingPractice';

const ModalFooter = styled.div`
  padding: 0 20px 30px 20px;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const generateOrderActionElements = (
  orderStatus: OrderStatus,
  actionHandlers: Record<string, () => void>,
  payButtonLabel: string,
  highlightPrimary: boolean,
) => {
  switch (orderStatus) {
    case OrderStatus.NOT_PAID:
      return [
        <NewCommonButton key="cancel" color="blue_gray" size="sm" onClick={actionHandlers.cancelOrder}>
          주문 취소
        </NewCommonButton>,
        <OnboardingActionHighlight key="pay" active={highlightPrimary}>
          <NewCommonButton size="sm" onClick={actionHandlers.confirmPayment}>
            {payButtonLabel}
          </NewCommonButton>
        </OnboardingActionHighlight>,
      ];
    case OrderStatus.PAID:
      return [
        <NewCommonButton key="refund" color="blue_gray" size="sm" onClick={actionHandlers.refundOrder}>
          되돌리기
        </NewCommonButton>,
        <OnboardingActionHighlight key="serve" active={highlightPrimary}>
          <NewCommonButton size="sm" onClick={actionHandlers.serveOrder}>
            서빙 완료
          </NewCommonButton>
        </OnboardingActionHighlight>,
      ];
    case OrderStatus.SERVED:
      return [
        <NewCommonButton key="pay-again" color="blue_gray" size="sm" onClick={actionHandlers.payOrder}>
          되돌리기
        </NewCommonButton>,
      ];
    default:
      return [];
  }
};

interface OrderModalFooterContentsProps {
  order: Order;
  isPostpaid: boolean;
  closeModal: () => void;
}

function OrderModalFooterContents({ order, isPostpaid, closeModal }: OrderModalFooterContentsProps) {
  const { workspaceId } = useParams<{ workspaceId: string }>();
  const { payOrder, cancelOrder, serveOrder, refundOrder } = useAdminOrder(workspaceId);
  const isPracticeStepOrder = usePracticeStepOrder(workspaceId);
  const { id, status: orderStatus } = order;
  const highlightPrimary = isPracticeStepOrder(order, PRACTICE_STEP.PAY) || isPracticeStepOrder(order, PRACTICE_STEP.SERVE);

  const readOnly = useAtomValue(orderModalReadOnlyAtom);

  if (readOnly) {
    return <ModalFooter></ModalFooter>;
  }

  // SERVED의 되돌리기도 payOrder(SERVED → PAID)를 쓰므로, 결제 확인 이벤트는 미결제 버튼 전용 핸들러에서만 보낸다
  const actionHandlers = {
    confirmPayment: async () => {
      closeModal();
      const isPaid = await payOrder(id);
      if (isPaid) trackEvent(GA_EVENT.ORDER_PAY_CONFIRM, { workspace_id: workspaceId, location: ORDER_EVENT_LOCATION.DETAIL_MODAL, is_postpaid: isPostpaid });
    },
    payOrder: () => {
      closeModal();
      payOrder(id);
    },
    cancelOrder: () => {
      closeModal();
      cancelOrder(id);
    },
    serveOrder: () => {
      closeModal();
      serveOrder(id);
    },
    refundOrder: () => {
      closeModal();
      refundOrder(id);
    },
  };

  const elements = generateOrderActionElements(orderStatus, actionHandlers, getAcceptButtonLabel(isPostpaid), highlightPrimary);

  return <ModalFooter>{elements}</ModalFooter>;
}

export default OrderModalFooterContents;
