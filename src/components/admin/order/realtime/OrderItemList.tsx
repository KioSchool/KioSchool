import { useRef } from 'react';
import styled from '@emotion/styled';
import useHiddenRowCount from '@hooks/admin/useHiddenRowCount';
import { Order } from '@@types/index';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { getDisplayedComponentQuantity, getDisplayedQuantity, getSortedComponents, isComponentServed } from '@utils/orderProduct';
import { Color } from '@resources/colors';

const HIDDEN_ROW_HINT_HEIGHT = 22;

const Container = styled.div`
  position: relative;
  width: 100%;
  flex: 1 1 0;
  min-height: 0;
  ${colFlex()}
`;

const ListContainer = styled.div`
  width: 100%;
  flex-grow: 1;
  padding: 6px 0;
  overflow-y: auto;
  box-sizing: border-box;
  ${colFlex()}
`;

const HiddenRowHint = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: ${HIDDEN_ROW_HINT_HEIGHT}px;
  border-top: 1px dashed ${Color.BORDER_GREY};
  box-sizing: border-box;
  font-size: 12px;
  font-weight: 800;
  color: ${Color.KIO_ORANGE_DARK};
  background-color: ${Color.WHITE};
  pointer-events: none;
  ${rowFlex({ justify: 'center', align: 'center' })}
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

function getHiddenRowText(hiddenRows: { products: number; components: number }) {
  if (hiddenRows.products > 0) return `외 메뉴 ${hiddenRows.products}개`;
  if (hiddenRows.components > 0) return `외 구성품 ${hiddenRows.components}개`;
  return '';
}

function OrderItemList({ order }: OrderItemListProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const rowKey = order.orderProducts.map((orderProduct) => `${orderProduct.id}:${orderProduct.components?.length ?? 0}`).join('|');
  const hiddenRowText = getHiddenRowText(useHiddenRowCount(listRef, rowKey, HIDDEN_ROW_HINT_HEIGHT));

  return (
    <Container>
      <ListContainer ref={listRef}>
        {order.orderProducts.map((orderProduct) => (
          <ItemGroup key={orderProduct.id}>
            <ItemContainer data-order-row="product">
              <ItemText $isServed={orderProduct.isServed}>{orderProduct.productName}</ItemText>
              <QuantityText $isServed={orderProduct.isServed}>{getDisplayedQuantity(orderProduct)}</QuantityText>
            </ItemContainer>
            {getSortedComponents(orderProduct).map((component) => (
              <ComponentContainer key={component.id} data-order-row="component">
                <ComponentText $isServed={isComponentServed(component)}>{component.name}</ComponentText>
                <ComponentQuantityText $isServed={isComponentServed(component)}>{getDisplayedComponentQuantity(component)}</ComponentQuantityText>
              </ComponentContainer>
            ))}
          </ItemGroup>
        ))}
      </ListContainer>
      {hiddenRowText && <HiddenRowHint>{hiddenRowText}</HiddenRowHint>}
    </Container>
  );
}

export default OrderItemList;
