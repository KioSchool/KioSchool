import styled from '@emotion/styled';
import { useParams } from 'react-router-dom';
import { useAtomValue } from 'jotai';
import keyBy from 'lodash/keyBy';
import { Order, OrderProduct, OrderProductComponent, OrderStatus, Product } from '@@types/index';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { Color } from '@resources/colors';
import useServeOrderProduct from '@hooks/admin/useServeOrderProduct';
import { adminProductsAtom } from '@jotai/admin/atoms';
import { orderModalReadOnlyAtom } from '@jotai/atoms';
import OrderModalProductList from './OrderModalProductsList';

const ModalContent = styled.div`
  color: ${Color.TEXT_DEFAULT};
  gap: 10px;
  ${colFlex({ justify: 'start', align: 'start' })}
`;

const TitleContainer = styled.div`
  width: 100%;
  padding: 0 30px;
  box-sizing: border-box;
  ${rowFlex({ justify: 'space-between', align: 'end' })}
`;

const StatusLabelContainer = styled.div<{ isServed: boolean }>`
  width: 84px;
  height: 24px;
  border-radius: 8px;
  box-sizing: border-box;
  font-size: 12px;
  background-color: ${(props) => (props.isServed ? Color.KIO_ORANGE : 'white')};
  border: ${(props) => (props.isServed ? '' : `1px solid ${Color.BORDER_GREY}`)};
  color: ${(props) => (props.isServed ? '#ffffff' : Color.TEXT_DEFAULT)};
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const TotalLabelContainer = styled.div`
  padding: 2px 30px 0 30px;
  width: 100%;
  box-sizing: border-box;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const MainLabel = styled.div`
  font-size: 16px;
  font-weight: 700;
`;

interface OrderModalMainContentsProps {
  order: Order;
}

function OrderModalMainContents({ order }: OrderModalMainContentsProps) {
  const { workspaceId } = useParams<{ workspaceId: string }>();
  const { serve } = useServeOrderProduct(workspaceId, order);

  const readOnly = useAtomValue(orderModalReadOnlyAtom);

  const products = useAtomValue(adminProductsAtom);
  const productMap: Record<number, Product | undefined> = keyBy(products, 'id');

  const isPaidStatus = order.status === OrderStatus.PAID;
  const isAllServed = order.orderProducts.every((orderProduct) => orderProduct.isServed);

  const handleIncrease = (orderProduct: OrderProduct) => {
    if (!readOnly) serve({ orderProductId: orderProduct.id, delta: 1 });
  };

  const handleDecrease = (orderProduct: OrderProduct) => {
    if (!readOnly) serve({ orderProductId: orderProduct.id, delta: -1 });
  };

  const handleComponentIncrease = (orderProduct: OrderProduct, component: OrderProductComponent) => {
    if (!readOnly) serve({ orderProductId: orderProduct.id, componentId: component.id, delta: 1 });
  };

  const handleComponentDecrease = (orderProduct: OrderProduct, component: OrderProductComponent) => {
    if (!readOnly) serve({ orderProductId: orderProduct.id, componentId: component.id, delta: -1 });
  };

  return (
    <ModalContent>
      <TitleContainer>
        <MainLabel>{`주문 상품 ${order.orderProducts.length}개`}</MainLabel>
        {isPaidStatus && <StatusLabelContainer isServed={isAllServed}>{isAllServed ? '서빙 완료' : '서빙 미완료'}</StatusLabelContainer>}
      </TitleContainer>

      <OrderModalProductList
        orderProducts={order.orderProducts}
        productMap={productMap}
        isPaidStatus={isPaidStatus}
        onIncrease={handleIncrease}
        onDecrease={handleDecrease}
        onComponentIncrease={handleComponentIncrease}
        onComponentDecrease={handleComponentDecrease}
      />

      <TotalLabelContainer>
        <MainLabel>{'총 결제 금액'}</MainLabel>
        <MainLabel>{`${order.totalPrice.toLocaleString()}원`}</MainLabel>
      </TotalLabelContainer>
    </ModalContent>
  );
}

export default OrderModalMainContents;
