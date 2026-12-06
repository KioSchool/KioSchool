import { createSearchParams, useNavigate, useSearchParams } from 'react-router-dom';
import styled from '@emotion/styled';
import keyBy from 'lodash/keyBy';
import { useAtom, useAtomValue } from 'jotai';
import { useEffect, useMemo, useRef } from 'react';
import ProductCounterBadge from '@components/user/product/ProductCounterBadge';
import OrderButton from '@components/user/order/OrderButton';
import { colFlex, rowFlex } from '@styles/flexStyles';
import OrderStickyNavBar from '@components/user/order/OrderStickyNavBar';
import { Color } from '@resources/colors';
import { userOrderBasketAtom, userProductsAtom, userWorkspaceAtom } from '@jotai/user/atoms';
import useOrder from '@hooks/user/useOrder';
import useReturnToOrderPage from '@hooks/user/useReturnToOrderPage';
import { API_ERROR_CODES } from '@constants/errorCodes';
import { isApiErrorCode } from '@utils/apiError';
import { basketToGaItems, calculateBasketTotalAmount, getBasketItemsWithProduct } from '@utils/orderBasket';
import { trackEvent } from '@utils/analytics';
import { GA_CURRENCY, GA_EVENT } from '@constants/analytics';
import { OrderCard, OrderCardDivider, OrderCardTitle } from '@components/user/order/orderCardStyles';

const ORDER_UNAVAILABLE_MESSAGE = '아직 주문을 받을 수 없는 테이블입니다.\n직원에게 테이블 사용 시작을 요청해주세요.';

const Container = styled.div`
  min-height: 100vh;
  padding-top: 50px;
  box-sizing: border-box;
`;

const SubContainer = styled.div`
  box-sizing: border-box;
  width: 100%;
  padding: 20px 20px 130px;
  gap: 10px;
  ${colFlex({ justify: 'center', align: 'center' })}
`;

const OrderBasketContainer = styled(OrderCard)`
  padding: 4px 16px;
`;

const Header = styled.div`
  box-sizing: border-box;
  width: 100%;
  padding: 0 2px;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const Button = styled.button`
  padding: 4px 0;
  background: none;
  color: ${Color.TEXT_SUBTLE};
  font: inherit;
  font-size: 13px;
  border: none;
  cursor: pointer;
`;

const ProductCounterBadgeContainer = styled.div`
  width: 100%;
  ${colFlex()}
`;

function OrderBasket() {
  const workspace = useAtomValue(userWorkspaceAtom);
  const products = useAtomValue(userProductsAtom);
  const [orderBasket, setOrderBasket] = useAtom(userOrderBasketAtom);
  const productsMap = useMemo(() => {
    return keyBy(products, 'id');
  }, [products]);

  const basketItems = useMemo(() => getBasketItemsWithProduct(orderBasket, productsMap), [orderBasket, productsMap]);
  const totalAmount = calculateBasketTotalAmount(orderBasket, productsMap);

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const workspaceId = searchParams.get('workspaceId');
  const tableNo = searchParams.get('tableNo');
  const tableHash = searchParams.get('tableHash');

  const { createOrder, checkOrderAvailable } = useOrder();
  const isCheckingRef = useRef(false);

  // 담긴 게 없으면 주문 화면으로 되돌린다.
  // 상품 목록에서 사라진 항목만 남은 경우도 "보여줄 게 없는" 상태이므로 같이 처리한다.
  // 이 화면은 상품을 직접 조회하지 않고 주문 화면이 채워둔 목록을 쓰므로, 로딩 중을 빈 목록으로 오인할 여지가 없다.
  useReturnToOrderPage(basketItems.length === 0);

  const hasTrackedViewCartRef = useRef(false);

  useEffect(() => {
    if (hasTrackedViewCartRef.current || basketItems.length === 0) return;

    hasTrackedViewCartRef.current = true;
    trackEvent(GA_EVENT.VIEW_CART, { items: basketToGaItems(orderBasket, productsMap), value: totalAmount, currency: GA_CURRENCY });
  }, [basketItems.length, orderBasket, productsMap, totalAmount]);

  const clearOrderBasket = () => {
    if (!confirm('정말로 모두 삭제하시겠습니까?')) return;

    trackEvent(GA_EVENT.REMOVE_FROM_CART, { items: basketToGaItems(orderBasket, productsMap), value: totalAmount, currency: GA_CURRENCY });
    setOrderBasket([]);
  };

  const errorHandler = (error: unknown) => {
    if (isApiErrorCode(error, API_ERROR_CODES.NOT_SELLABLE_PRODUCT)) {
      alert('품절된 상품이 있습니다. 주문 화면으로 돌아갑니다.');
      setOrderBasket([]);
      return;
    }
  };

  const proceedOrder = () => {
    if (totalAmount === 0) {
      trackEvent(GA_EVENT.BEGIN_CHECKOUT, { items: basketToGaItems(orderBasket, productsMap), value: totalAmount, currency: GA_CURRENCY });

      createOrder(workspaceId, tableHash, orderBasket, '0원 주문')
        .then((res) => {
          navigate({
            pathname: '/order-complete',
            search: createSearchParams({
              orderId: res.data.id.toString(),
              workspaceId: workspaceId || '',
              tableNo: tableNo || '',
              tableHash: tableHash || '',
            }).toString(),
          });
        })
        .catch(errorHandler);

      return;
    }

    navigate({
      pathname: '/order-pay',
      search: createSearchParams(searchParams).toString(),
    });
  };

  const navigateHandler = () => {
    if (isCheckingRef.current) return;
    isCheckingRef.current = true;

    checkOrderAvailable(workspaceId, tableNo)
      .then((isAvailable) => {
        if (!isAvailable) {
          alert(ORDER_UNAVAILABLE_MESSAGE);
          return;
        }

        proceedOrder();
      })
      .finally(() => {
        isCheckingRef.current = false;
      });
  };

  return (
    <Container className={'order-basket-container'}>
      <OrderStickyNavBar showNavBar={true} workspaceName={workspace.name} tableNo={tableNo} useShareButton={false} />
      <SubContainer>
        <Header>
          <OrderCardTitle>장바구니</OrderCardTitle>
          <Button onClick={clearOrderBasket}>전체 삭제</Button>
        </Header>
        <OrderBasketContainer className={'order-basket-content'}>
          {basketItems.map(({ basketItem, product }, index) => {
            const isShowDivider = index !== basketItems.length - 1;

            return (
              <ProductCounterBadgeContainer key={basketItem.productId}>
                <ProductCounterBadge product={product} />
                {isShowDivider && <OrderCardDivider />}
              </ProductCounterBadgeContainer>
            );
          })}
        </OrderBasketContainer>
        <OrderButton showButton={basketItems.length > 0} buttonLabel={`${totalAmount.toLocaleString()}원 주문하기`} onClick={navigateHandler} />
      </SubContainer>
    </Container>
  );
}

export default OrderBasket;
