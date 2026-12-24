import { Meta, StoryObj } from '@storybook/react';
import { BrowserRouter } from 'react-router-dom';
import { Provider, createStore } from 'jotai';
import styled from '@emotion/styled';
import { OrderStatus } from '@@types/index';
import PaidOrderCard from './PaidOrderCard';
import { createFixtureOrder } from './realtimeOrderFixtures';

const Frame = styled.div`
  width: 200px;
`;

function withProviders(Story: () => JSX.Element) {
  return (
    <BrowserRouter>
      <Provider store={createStore()}>
        <Frame>
          <Story />
        </Frame>
      </Provider>
    </BrowserRouter>
  );
}

const meta: Meta<typeof PaidOrderCard> = {
  title: 'Components/Admin/OrderRealtime/PaidOrderCard',
  component: PaidOrderCard,
  decorators: [withProviders],
};

export default meta;
type Story = StoryObj<typeof PaidOrderCard>;

export const Fresh: Story = {
  args: {
    order: createFixtureOrder({
      id: 1,
      status: OrderStatus.PAID,
      minutesAgo: 3,
      tableNumber: 7,
      customerName: '이서준',
      products: [
        { productId: 9003, productName: '모둠 감자튀김', quantity: 1 },
        { productId: 9004, productName: '하이볼', quantity: 2 },
      ],
    }),
  },
};

export const Warning: Story = {
  args: {
    order: createFixtureOrder({
      id: 2,
      status: OrderStatus.PAID,
      minutesAgo: 17,
      tableNumber: 12,
      products: [
        { productId: 9002, productName: '김치전', quantity: 1 },
        { productId: 9006, productName: '생수 500ml', quantity: 2 },
      ],
    }),
  },
};

export const Danger: Story = {
  args: {
    order: createFixtureOrder({
      id: 3,
      status: OrderStatus.PAID,
      minutesAgo: 28,
      tableNumber: 3,
      customerName: '박지인',
      products: [{ productId: 9005, productName: '산낙지', quantity: 1 }],
    }),
  },
};

export const PartiallyServed: Story = {
  args: {
    order: createFixtureOrder({
      id: 4,
      status: OrderStatus.PAID,
      minutesAgo: 9,
      tableNumber: 12,
      products: [
        { productId: 9001, productName: '닭꼬치', quantity: 3, servedCount: 1 },
        { productId: 9006, productName: '생수 500ml', quantity: 2, servedCount: 2 },
      ],
    }),
  },
};

export const AboutToWarn: Story = {
  args: {
    order: createFixtureOrder({
      id: 5,
      status: OrderStatus.PAID,
      minutesAgo: 14.85,
      tableNumber: 21,
      products: [{ productId: 9004, productName: '하이볼', quantity: 1 }],
    }),
  },
};

export const WithSetProduct: Story = {
  args: {
    order: createFixtureOrder({
      id: 6,
      status: OrderStatus.PAID,
      minutesAgo: 5,
      tableNumber: 3,
      products: [
        {
          productId: 9007,
          productName: '감튀 하이볼 세트',
          quantity: 2,
          components: [
            { name: '감자튀김', quantity: 1, servedCount: 2 },
            { name: '하이볼', quantity: 2, servedCount: 1 },
          ],
        },
        { productId: 9001, productName: '닭꼬치', quantity: 1 },
      ],
    }),
  },
};

export const WithHiddenProducts: Story = {
  args: {
    order: createFixtureOrder({
      id: 7,
      status: OrderStatus.PAID,
      minutesAgo: 5,
      tableNumber: 3,
      products: [
        {
          productId: 9007,
          productName: '모둠 안주 세트',
          quantity: 1,
          components: ['떡볶이', '감자튀김', '김치전', '닭꼬치', '콜라', '하이볼', '생수'].map((name) => ({ name, quantity: 1 })),
        },
        { productId: 9001, productName: '닭꼬치', quantity: 1 },
      ],
    }),
  },
};
