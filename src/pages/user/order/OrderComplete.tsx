import { useEffect, useState } from 'react';
import { createSearchParams, useNavigate, useSearchParams } from 'react-router-dom';
import styled from '@emotion/styled';
import { useAtomValue } from 'jotai';
import { useResetAtom } from 'jotai/utils';
import useOrder from '@hooks/user/useOrder';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { Color } from '@resources/colors';
import OrderStickyNavBar from '@components/user/order/OrderStickyNavBar';
import OrderStatusBar from '@components/user/order/OrderStatusBar';
import useRefresh from '@hooks/useRefresh';
import OrderButton from '@components/user/order/OrderButton';
import { userOrderBasketAtom, userWorkspaceAtom } from '@jotai/user/atoms';
import useBlockPopState from '@hooks/useBlockPopState';
import { defaultUserOrderValue } from '@@types/defaultValues';
import { Order, OrderStatus, POSTPAID_PAYMENT_METHOD } from '@@types/index';
import { ORDER_ROUTES } from '@constants/routes';
import { isOverOneDay } from '@utils/formatDate';
import useWorkspace from '@hooks/user/useWorkspace';
import CustomerDonationModal from '@components/user/order/orderComplete/CustomerDonationModal';
import SessionOrderHistoryButton from '@components/user/order/orderComplete/SessionOrderHistoryButton';
import { OrderCard, OrderCardDivider, OrderCardTitle, OrderItemName, OrderItemQuantity } from '@components/user/order/orderCardStyles';

const Container = styled.div`
  width: 100%;
  height: 100%;
  padding-top: 50px;
`;

const SubContainer = styled.div`
  box-sizing: border-box;
  width: 100%;
  padding: 20px 20px 130px;
  gap: 12px;
  ${colFlex({ justify: 'center', align: 'start' })}
`;

const ContentsContainer = styled(OrderCard)`
  padding: 18px 20px;
  gap: 16px;
`;

const TitleRow = styled.div`
  width: 100%;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const SubTitle = styled.div`
  color: ${Color.TEXT_STRONG};
  font-size: 20px;
  font-weight: 700;
  line-height: 1.45;
`;

const TotalValue = styled.div`
  color: ${Color.TEXT_STRONG};
  font-size: 17px;
  font-weight: 700;
`;

const InfoContainer = styled.div`
  width: 100%;
  box-sizing: border-box;
  gap: 10px;
  ${colFlex()}
`;

const InfoRow = styled.div`
  width: 100%;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const ContentText = styled.div`
  font-size: 14px;
  color: ${Color.TEXT_SUBTLE};
`;

const ValueText = styled.div`
  font-size: 14px;
  color: ${Color.TEXT_DEFAULT};
`;

const OrderStatusContainer = styled.div<{}>`
  box-sizing: border-box;
  width: 100%;
  gap: 12px;
  ${colFlex({ justify: 'space-between', align: 'start' })};
`;

const OrderProductContainer = styled.div`
  box-sizing: border-box;
  width: 100%;
  gap: 10px;
  ${colFlex()}
`;

const OrderPriceContainer = styled.div`
  box-sizing: border-box;
  width: 100%;
  ${rowFlex({ justify: 'space-between', align: 'center' })};
`;

const OrderProductRow = styled.div`
  width: 100%;
  ${rowFlex({ justify: 'space-between' })}
`;

const OrderProductText = styled.div`
  font-size: 14px;
  color: ${Color.TEXT_DEFAULT};
`;

function OrderComplete() {
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');
  const workspaceId = searchParams.get('workspaceId');
  const tableNo = searchParams.get('tableNo');
  const tableHash = searchParams.get('tableHash');

  const { fetchOrder, fetchSessionOrders } = useOrder();
  const { fetchWorkspace } = useWorkspace();
  const { allowPullToRefresh } = useRefresh();
  const resetOrderBasket = useResetAtom(userOrderBasketAtom);
  const [order, setOrder] = useState<Order>(defaultUserOrderValue);
  const [sessionOrders, setSessionOrders] = useState<Order[]>([]);
  const workspace = useAtomValue(userWorkspaceAtom);

  const dateConverter = (date: Date) => {
    const isAm = date.getHours() < 12;
    const ampm = isAm ? '오전' : '오후';
    const hour = isAm ? date.getHours() : date.getHours() - 12;

    return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일 ${ampm} ${hour}시 ${date.getMinutes()}분`;
  };

  const isPostpaid = order.paymentMethod === POSTPAID_PAYMENT_METHOD;
  const isDonationEligible = order.id !== defaultUserOrderValue.id && order.id === Number(orderId) && order.status !== OrderStatus.CANCELLED;

  useBlockPopState();

  const handleSessionOrderHistoryClick = () => {
    navigate({ pathname: ORDER_ROUTES.ORDER_HISTORY, search: createSearchParams(searchParams).toString() });
  };

  const fetchIntervalTime = 60000;

  useEffect(() => {
    let intervalId: NodeJS.Timeout | null = null;
    let terminated = false;

    const stopPolling = () => {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
    };

    const pollOrder = async () => {
      if (!orderId) return;

      const orderData = await fetchOrder(orderId);
      setOrder(orderData);

      if (orderData.status === OrderStatus.SERVED || orderData.status === OrderStatus.CANCELLED || isOverOneDay(orderData.createdAt)) {
        terminated = true;
        stopPolling();
      }
    };

    const startPolling = () => {
      if (intervalId || terminated) return;
      intervalId = setInterval(pollOrder, fetchIntervalTime);
    };

    // 백그라운드 탭에서는 모바일 OS가 fetch를 throttle/abort 하므로 폴링 자체를 멈춘다.
    const handleVisibilityChange = () => {
      if (terminated) return;

      if (document.hidden) {
        stopPolling();
      } else {
        pollOrder();
        startPolling();
      }
    };

    if (!orderId || !workspaceId) {
      alert('주문 정보가 없습니다. 다시 주문해주세요.');
      navigate(-1);
      return;
    }

    if (!document.hidden) {
      pollOrder();
      startPolling();
    }
    document.addEventListener('visibilitychange', handleVisibilityChange);

    resetOrderBasket();
    allowPullToRefresh();
    fetchWorkspace(workspaceId);
    fetchSessionOrders(workspaceId, tableHash, orderId).then(setSessionOrders);

    return () => {
      stopPolling();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [orderId]);

  return (
    <Container className={'order-complete-container'}>
      <OrderStickyNavBar showNavBar={true} workspaceName={workspace.name} tableNo={tableNo} useShareButton={true} useLeftArrow={false} />
      <SubContainer className={'order-complete-sub-container'}>
        <TitleRow>
          <SubTitle>주문내역</SubTitle>
          <SessionOrderHistoryButton orders={sessionOrders} onClick={handleSessionOrderHistoryClick} />
        </TitleRow>
        <ContentsContainer>
          <InfoContainer>
            <OrderCardTitle>주문 정보</OrderCardTitle>
            <InfoRow>
              <ContentText>주문일시</ContentText>
              <ValueText>{dateConverter(new Date(order.createdAt))}</ValueText>
            </InfoRow>
            <InfoRow>
              <ContentText>주문번호</ContentText>
              <ValueText>{order.orderNumber}</ValueText>
            </InfoRow>
            {isPostpaid && (
              <InfoRow>
                <ContentText>계산</ContentText>
                <ValueText>나가실 때 한 번에</ValueText>
              </InfoRow>
            )}
            {!isPostpaid && (
              <InfoRow>
                <ContentText>입금자명</ContentText>
                <ValueText>{order.customerName}</ValueText>
              </InfoRow>
            )}
          </InfoContainer>
          <OrderCardDivider />
          <OrderStatusContainer>
            <OrderCardTitle>주문 상태</OrderCardTitle>
            <OrderStatusBar status={order.status} paymentMethod={order.paymentMethod} />
          </OrderStatusContainer>
          <OrderCardDivider />
          <OrderProductContainer>
            <OrderCardTitle>상품 정보</OrderCardTitle>
            {order.orderProducts.map((orderProduct) => (
              <OrderProductRow key={orderProduct.id}>
                <OrderItemName>
                  {orderProduct.productName}
                  <OrderItemQuantity>{orderProduct.quantity}개</OrderItemQuantity>
                </OrderItemName>
                <OrderProductText>{orderProduct.totalPrice.toLocaleString()}원</OrderProductText>
              </OrderProductRow>
            ))}
          </OrderProductContainer>
          <OrderCardDivider />
          <OrderPriceContainer key={order.id}>
            <OrderCardTitle>합계</OrderCardTitle>
            <TotalValue>{order.totalPrice.toLocaleString()}원</TotalValue>
          </OrderPriceContainer>
        </ContentsContainer>
        <CustomerDonationModal key={orderId} orderId={orderId} workspaceId={workspaceId} eligible={isDonationEligible} />
      </SubContainer>
      <OrderButton
        showButton={true}
        buttonLabel={`더 주문하기`}
        onClick={() =>
          navigate({
            pathname: ORDER_ROUTES.ORDER,
            search: createSearchParams({
              workspaceId: workspaceId || '',
              tableNo: tableNo || '',
              tableHash: tableHash || '',
            }).toString(),
          })
        }
      />
    </Container>
  );
}

export default OrderComplete;
