import styled from '@emotion/styled';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { formatKoreanTime } from '@utils/formatDate';
import { formatCurrency } from '@utils/formatNumber';
import { Order } from '@@types/index';

const Container = styled.div`
  width: 100%;
  ${colFlex()}
`;

const OrderBlock = styled.div`
  padding: 10px 0;
  border-bottom: 1px dashed ${Color.BORDER_GREY};
  gap: 6px;
  ${colFlex()}

  &:first-of-type {
    padding-top: 0;
  }

  &:last-of-type {
    border-bottom: none;
  }
`;

const OrderHead = styled.div`
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const OrderMeta = styled.div`
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: ${Color.MUTED_GREY};
`;

const OrderTotal = styled.div`
  font-size: 14px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: ${Color.TEXT_DEFAULT};
`;

const ItemLine = styled.div`
  padding-left: 10px;
  font-size: 14px;
  color: ${Color.TEXT_DEFAULT};
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const ItemName = styled.div`
  gap: 6px;
  ${rowFlex({ align: 'center' })}
`;

const ItemQuantity = styled.span`
  font-size: 13px;
  color: ${Color.MUTED_GREY};
`;

const ItemAmount = styled.span`
  font-variant-numeric: tabular-nums;
  color: ${Color.TEXT_SUBTLE};
`;

interface TableBillOrderListProps {
  orders: Order[];
}

function TableBillOrderList({ orders }: TableBillOrderListProps) {
  return (
    <Container>
      {orders.map((order) => (
        <OrderBlock key={order.id}>
          <OrderHead>
            <OrderMeta>{`#${order.orderNumber} · ${formatKoreanTime(order.createdAt)}`}</OrderMeta>
            <OrderTotal>{formatCurrency(order.totalPrice)}</OrderTotal>
          </OrderHead>
          {order.orderProducts.map((product) => (
            <ItemLine key={product.id}>
              <ItemName>
                {product.productName}
                <ItemQuantity>{`${product.quantity}개`}</ItemQuantity>
              </ItemName>
              <ItemAmount>{formatCurrency(product.totalPrice)}</ItemAmount>
            </ItemLine>
          ))}
        </OrderBlock>
      ))}
    </Container>
  );
}

export default TableBillOrderList;
