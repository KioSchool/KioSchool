import styled from '@emotion/styled';
import { OrderProductComponent } from '@@types/index';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { isComponentServed } from '@utils/orderProduct';
import OrderModalProductButtons from './OrderModalProductButtons';

const List = styled.div`
  width: 100%;
  padding: 12px 0 8px 80px;
  box-sizing: border-box;
  gap: 12px;
  ${colFlex()}
`;

const ComponentRow = styled.div`
  width: 100%;
  min-height: 28px;
  gap: 12px;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const ComponentName = styled.div<{ isServed: boolean }>`
  min-width: 0;
  font-size: 13px;
  color: ${({ isServed }) => (isServed ? Color.KIO_ORANGE : Color.TEXT_DEFAULT)};
  overflow-wrap: anywhere;

  &::before {
    content: '└ ';
    color: ${Color.TEXT_HINT};
  }
`;

const ComponentQuantity = styled.div`
  flex-shrink: 0;
  font-size: 12px;
  color: ${Color.TEXT_SUBTLE};
`;

interface OrderModalSetComponentListProps {
  components: OrderProductComponent[];
  isPaidStatus: boolean;
  onIncrease?: (component: OrderProductComponent) => void;
  onDecrease?: (component: OrderProductComponent) => void;
}

function OrderModalSetComponentList({ components, isPaidStatus, onIncrease, onDecrease }: OrderModalSetComponentListProps) {
  return (
    <List>
      {components.map((component) => {
        const isServed = isComponentServed(component);

        return (
          <ComponentRow key={component.id}>
            <ComponentName isServed={isServed}>{component.name}</ComponentName>
            {isPaidStatus && onIncrease && onDecrease ? (
              <OrderModalProductButtons
                servedCount={component.servedCount}
                quantity={component.totalQuantity}
                isServed={isServed}
                onIncrease={() => onIncrease(component)}
                onDecrease={() => onDecrease(component)}
              />
            ) : (
              <ComponentQuantity>{`${component.totalQuantity}개`}</ComponentQuantity>
            )}
          </ComponentRow>
        );
      })}
    </List>
  );
}

export default OrderModalSetComponentList;
