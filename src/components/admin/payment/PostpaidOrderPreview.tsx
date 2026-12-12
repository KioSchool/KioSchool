import styled from '@emotion/styled';
import OrderStatusBar from '@components/user/order/OrderStatusBar';
import { OrderCard, OrderCardDivider, OrderCardTitle, OrderItemName, OrderItemQuantity } from '@components/user/order/orderCardStyles';
import { SAMPLE_AMOUNT, SAMPLE_PRODUCTS } from '@components/admin/account/preview/previewConstants';
import { OrderStatus, POSTPAID_PAYMENT_METHOD } from '@@types/index';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

const Body = styled.div`
  box-sizing: border-box;
  width: 100%;
  padding: 20px;
  gap: 12px;
  ${colFlex({ align: 'stretch' })}
`;

const SubTitle = styled.div`
  color: ${Color.TEXT_STRONG};
  font-size: 20px;
  font-weight: 700;
`;

const Contents = styled(OrderCard)`
  padding: 18px 20px;
  gap: 16px;
`;

const Group = styled.div`
  gap: 10px;
  ${colFlex({ align: 'stretch' })}
`;

const Row = styled.div`
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const Label = styled.span`
  color: ${Color.TEXT_SUBTLE};
  font-size: 14px;
`;

const Value = styled.span`
  color: ${Color.TEXT_DEFAULT};
  font-size: 14px;
`;

const Strong = styled.span`
  color: ${Color.TEXT_STRONG};
  font-size: 17px;
  font-weight: 700;
`;

function PostpaidOrderPreview() {
  return (
    <Body>
      <SubTitle>주문내역</SubTitle>
      <Contents>
        <Group>
          <OrderCardTitle>주문 정보</OrderCardTitle>
          <Row>
            <Label>주문번호</Label>
            <Value>12</Value>
          </Row>
          <Row>
            <Label>계산</Label>
            <Value>나가실 때 한 번에</Value>
          </Row>
        </Group>
        <OrderCardDivider />
        <Group>
          <OrderCardTitle>주문 상태</OrderCardTitle>
          <OrderStatusBar status={OrderStatus.NOT_PAID} paymentMethod={POSTPAID_PAYMENT_METHOD} />
        </Group>
        <OrderCardDivider />
        <Group>
          <OrderCardTitle>상품 정보</OrderCardTitle>
          {SAMPLE_PRODUCTS.map((product) => (
            <Row key={product.id}>
              <OrderItemName>
                {product.productName}
                <OrderItemQuantity>{`${product.quantity}개`}</OrderItemQuantity>
              </OrderItemName>
              <Value>{`${product.totalPrice.toLocaleString()}원`}</Value>
            </Row>
          ))}
        </Group>
        <OrderCardDivider />
        <Row>
          <OrderCardTitle>합계</OrderCardTitle>
          <Strong>{`${SAMPLE_AMOUNT.toLocaleString()}원`}</Strong>
        </Row>
      </Contents>
    </Body>
  );
}

export default PostpaidOrderPreview;
