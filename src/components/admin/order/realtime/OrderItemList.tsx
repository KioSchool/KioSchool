import styled from '@emotion/styled';
import { Order } from '@@types/index';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { getDisplayedComponentQuantity, getDisplayedQuantity, getSortedComponents, isComponentServed } from '@utils/orderProduct';
import { Color } from '@resources/colors';

const ListContainer = styled.div`
  width: 100%;
  flex-grow: 1;
  padding: 6px 0;
  overflow-y: auto;
  ${colFlex()}
`;

const ItemContainer = styled.div`
  width: 100%;
  ${rowFlex({ justify: 'space-between', align: 'start' })}
`;

const ItemText = styled.div<{ $isServed: boolean }>`
  height: 24px;
  font-size: 12px;
  font-weight: 400;
  color: ${({ $isServed }) => ($isServed ? Color.DISABLED_GREY : Color.TEXT_DEFAULT)};
  text-decoration: ${({ $isServed }) => ($isServed ? 'line-through' : 'none')};
`;

const QuantityText = styled(ItemText)`
  font-weight: 800;
`;

const ComponentContainer = styled(ItemContainer)`
  padding-left: 10px;
  box-sizing: border-box;
`;

const ComponentText = styled(ItemText)`
  height: 20px;
  font-size: 11px;
  color: ${({ $isServed }) => ($isServed ? Color.DISABLED_GREY : Color.TEXT_SUBTLE)};

  &::before {
    content: '└ ';
  }
`;

const ComponentQuantityText = styled(ComponentText)`
  font-weight: 700;

  &::before {
    content: none;
  }
`;

const ItemGroup = styled.div`
  width: 100%;
  ${colFlex()}
`;

interface OrderItemListProps {
  order: Order;
}

function OrderItemList({ order }: OrderItemListProps) {
  return (
    <ListContainer>
      {order.orderProducts.map((orderProduct) => (
        <ItemGroup key={orderProduct.id}>
          <ItemContainer>
            <ItemText $isServed={orderProduct.isServed}>{orderProduct.productName}</ItemText>
            <QuantityText $isServed={orderProduct.isServed}>{getDisplayedQuantity(orderProduct)}</QuantityText>
          </ItemContainer>
          {getSortedComponents(orderProduct).map((component) => (
            <ComponentContainer key={component.id}>
              <ComponentText $isServed={isComponentServed(component)}>{component.name}</ComponentText>
              <ComponentQuantityText $isServed={isComponentServed(component)}>{getDisplayedComponentQuantity(component)}</ComponentQuantityText>
            </ComponentContainer>
          ))}
        </ItemGroup>
      ))}
    </ListContainer>
  );
}

export default OrderItemList;
