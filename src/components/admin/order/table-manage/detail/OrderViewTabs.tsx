import styled from '@emotion/styled';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import { ORDER_VIEW, ORDER_VIEW_LABEL, OrderView } from '@utils/tableBill';

const ORDER_VIEWS: OrderView[] = [ORDER_VIEW.ORDER, ORDER_VIEW.MENU];

const TabContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  width: 100%;
  flex-shrink: 0;
  border-bottom: 1px solid ${Color.BORDER_GREY};
`;

const Tab = styled.button<{ isSelected: boolean }>`
  padding: 8px;
  margin-bottom: -1px;
  border: none;
  border-bottom: 3px solid ${({ isSelected }) => (isSelected ? Color.TEXT_DEFAULT : 'transparent')};
  background: none;
  font-family: inherit;
  font-weight: ${({ isSelected }) => (isSelected ? 700 : 400)};
  font-size: 13px;
  color: ${({ isSelected }) => (isSelected ? Color.TEXT_DEFAULT : Color.MUTED_GREY)};
  cursor: pointer;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

interface OrderViewTabsProps {
  value: OrderView;
  onChange: (view: OrderView) => void;
}

function OrderViewTabs({ value, onChange }: OrderViewTabsProps) {
  return (
    <TabContainer role="tablist" aria-label="주문 보기">
      {ORDER_VIEWS.map((view) => (
        <Tab key={view} type="button" role="tab" aria-selected={value === view} isSelected={value === view} onClick={() => onChange(view)}>
          {ORDER_VIEW_LABEL[view]}
        </Tab>
      ))}
    </TabContainer>
  );
}

export default OrderViewTabs;
