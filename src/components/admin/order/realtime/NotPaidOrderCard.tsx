import { memo } from 'react';
import { useParams } from 'react-router-dom';
import { Order } from '@@types/index';
import { GA_EVENT, ORDER_EVENT_LOCATION } from '@constants/analytics';
import { trackEvent } from '@utils/analytics';
import OrderDetailModal from '@components/admin/order/realtime/modal/order-detail/OrderDetailModal';
import { areOrdersEquivalent } from '@utils/memoCompareFunction';
import useFormattedTime from '@hooks/useFormattedTime';
import useModal from '@hooks/useModal';
import usePayOrderWithUndo from '@hooks/admin/usePayOrderWithUndo';
import useOnboardingPractice from '@hooks/admin/useOnboardingPractice';
import OnboardingActionHighlight from '@components/admin/order/table-manage/common/OnboardingActionHighlight';
import { PRACTICE_STEP } from '@utils/onboardingPractice';
import { extractMinFromDate } from '@utils/formatDate';
import { getAcceptButtonLabel, isPostpaidOrder } from '@utils/tableBill';
import { CardContainer, OrderInfoContainer, DescriptionContainer, CardFooter, CardText, TableNumberBadge, OrderAcceptButton } from '@styles/orderCardStyles';

interface OrderCardProps {
  order: Order;
}

const arePropsEqual = (prevProps: OrderCardProps, nextProps: OrderCardProps) => {
  return areOrdersEquivalent(prevProps.order, nextProps.order);
};

function NotPaidOrderCard({ order }: OrderCardProps) {
  const { workspaceId } = useParams<{ workspaceId: string }>();
  const { confirmPayment } = usePayOrderWithUndo(workspaceId);
  const delayMinutes = useFormattedTime<number>({ date: order.createdAt, formatter: extractMinFromDate });
  const { isModalOpen, openModal, closeModal } = useModal();
  const { isPracticeStepOrder } = useOnboardingPractice(workspaceId);

  const checkClickHandler = () => {
    confirmPayment(order);
  };

  const orderInfoClickHandler = () => {
    openModal();
    trackEvent(GA_EVENT.ORDER_CARD_OPEN, { workspace_id: workspaceId, location: ORDER_EVENT_LOCATION.NOT_PAID_CARD });
  };

  return (
    <CardContainer height={84}>
      <OrderInfoContainer onClick={orderInfoClickHandler}>
        <CardText size={16} weight={800}>
          {order.customerName}
        </CardText>
        <DescriptionContainer>
          <CardText size={12} weight={800}>{`${delayMinutes}분 전`}</CardText>
          <CardText size={12} weight={800}>{`총 ${order.totalPrice.toLocaleString()}원`}</CardText>
        </DescriptionContainer>
      </OrderInfoContainer>
      <OrderDetailModal order={order} isModalOpen={isModalOpen} closeModal={closeModal} />
      <CardFooter>
        <TableNumberBadge>{`테이블 ${order.tableNumber}`}</TableNumberBadge>
        <OnboardingActionHighlight active={isPracticeStepOrder(order, PRACTICE_STEP.PAY)}>
          <OrderAcceptButton type="button" onClick={checkClickHandler}>
            {getAcceptButtonLabel(isPostpaidOrder(order))}
          </OrderAcceptButton>
        </OnboardingActionHighlight>
      </CardFooter>
    </CardContainer>
  );
}

export default memo(NotPaidOrderCard, arePropsEqual);
