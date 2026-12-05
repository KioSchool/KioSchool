import { memo } from 'react';
import { useParams } from 'react-router-dom';
import styled from '@emotion/styled';
import { Order } from '@@types/index';
import { GA_EVENT, ORDER_EVENT_LOCATION } from '@constants/analytics';
import { trackEvent } from '@utils/analytics';
import OrderDetailModal from '@components/admin/order/realtime/modal/order-detail/OrderDetailModal';
import { areOrdersEquivalent } from '@utils/memoCompareFunction';
import useFormattedTime from '@hooks/useFormattedTime';
import useModal from '@hooks/useModal';
import usePayOrderWithUndo from '@hooks/admin/usePayOrderWithUndo';
import { extractMinFromDate } from '@utils/formatDate';
import { getAcceptButtonLabel } from '@utils/tableBill';
import { Color } from '@resources/colors';
import { CardContainer, OrderInfoContainer, DescriptionContainer, CardFooter, CardText, TableNumberBadge } from '@styles/orderCardStyles';

// 카드에 마우스를 올리면 CardContainer가 안쪽 요소를 전부 주황으로 칠하므로 버튼만 흰 바탕으로 뒤집는다
const AcceptButton = styled.button`
  height: 24px;
  padding: 0 10px;
  border: none;
  border-radius: 999px;
  font-family: inherit;
  font-size: 11px;
  font-weight: 800;
  white-space: nowrap;
  color: ${Color.WHITE};
  background-color: ${Color.KIO_ORANGE};
  cursor: pointer;

  div:hover > div > && {
    color: ${Color.KIO_ORANGE};
    background-color: ${Color.WHITE};
  }
`;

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
        <AcceptButton type="button" onClick={checkClickHandler}>
          {getAcceptButtonLabel(order)}
        </AcceptButton>
      </CardFooter>
    </CardContainer>
  );
}

export default memo(NotPaidOrderCard, arePropsEqual);
