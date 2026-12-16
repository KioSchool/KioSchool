import styled from '@emotion/styled';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { BrowserRouter } from 'react-router-dom';
import { AdminProduct, Product, ProductStatus, ProductType } from '@@types/index';
import { colFlex } from '@styles/flexStyles';
import ProductCard from './ProductCard';

const StoryContainer = styled.div`
  width: 100%;
  padding: 10px;
  box-sizing: border-box;
  background-color: #f0f0f0;
`;

const ProductList = styled.div`
  width: 100%;
  gap: 8px;
  ${colFlex()}
`;

const PRODUCT: Product = {
  name: '감자튀김',
  description: '상품명 표시 확인용 상품',
  price: 10000,
  status: ProductStatus.SELLING,
  imageUrl: '/logo192.png',
  id: 1,
  createdAt: '',
  updatedAt: '',
  productCategory: null,
};

const LONG_KOREAN_NAME = '매콤달콤치즈떡볶이한세트';
const LONG_UNBROKEN_NAME = 'ExtraSpicyCheeseTteokbokkiPartySet';
const EMOJI_NAME = '치즈🧀떡볶이🌶️감자튀김🍟세트';
const PRODUCT_NAMES = [PRODUCT.name, LONG_KOREAN_NAME, LONG_UNBROKEN_NAME, EMOJI_NAME];

const SET_PRODUCT: AdminProduct = {
  ...PRODUCT,
  id: 2,
  name: '족발 막국수 세트',
  description: '족발 소와 막국수를 함께',
  price: 25000,
  type: ProductType.SET,
  originalPrice: 28000,
  discountPrice: 3000,
  effectiveStatus: ProductStatus.SOLD_OUT,
  components: [
    {
      id: 1,
      name: '막국수',
      quantity: 1,
      displayOrder: 0,
      conditionProduct: { id: 3, name: '막국수', status: ProductStatus.SOLD_OUT },
    },
    {
      id: 2,
      name: '족발 소',
      quantity: 1,
      displayOrder: 1,
      conditionProduct: { id: 4, name: '족발', status: ProductStatus.SOLD_OUT },
    },
  ],
  linkedSets: [],
};

const LINKED_SINGLE_PRODUCT: AdminProduct = {
  ...PRODUCT,
  type: ProductType.SINGLE,
  originalPrice: null,
  discountPrice: null,
  effectiveStatus: ProductStatus.SELLING,
  components: [],
  linkedSets: [
    { id: 10, name: '닭꼬치 한판 세트', effectiveStatus: ProductStatus.SELLING },
    { id: 11, name: '분식 세트', effectiveStatus: ProductStatus.SOLD_OUT },
  ],
};

const meta: Meta<typeof ProductCard> = {
  title: 'Components/Admin/Product/ProductCard',
  component: ProductCard,
  decorators: [
    (Story) => (
      <BrowserRouter>
        <StoryContainer>
          <Story />
        </StoryContainer>
      </BrowserRouter>
    ),
  ],
  args: {
    product: PRODUCT,
    onStatusChange: fn(),
    onEdit: fn(),
    onDelete: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {};

export const Unsellable: Story = {
  args: { product: { ...PRODUCT, status: ProductStatus.SOLD_OUT } },
};

export const AutomaticallySoldOutSet: Story = {
  args: { product: SET_PRODUCT },
};

export const SetWithLinkedMenus: Story = {
  args: {
    product: {
      ...SET_PRODUCT,
      effectiveStatus: ProductStatus.SELLING,
      components: [
        { id: 1, name: '감자튀김', quantity: 1, displayOrder: 0, conditionProduct: { id: 3, name: '감자튀김', status: ProductStatus.SELLING } },
        { id: 2, name: '닭꼬치', quantity: 2, displayOrder: 1, conditionProduct: null },
      ],
    },
  },
};

export const SetWithoutLinkedMenu: Story = {
  args: {
    product: {
      ...SET_PRODUCT,
      effectiveStatus: ProductStatus.SELLING,
      components: SET_PRODUCT.components.map((component) => ({ ...component, conditionProduct: null })),
    },
  },
};

export const LinkedSingle: Story = {
  args: { product: LINKED_SINGLE_PRODUCT },
};

export const LinkedSingleSoldOut: Story = {
  args: { product: { ...LINKED_SINGLE_PRODUCT, status: ProductStatus.SOLD_OUT, effectiveStatus: ProductStatus.SOLD_OUT } },
};

export const LongKoreanName: Story = {
  args: { product: { ...PRODUCT, name: LONG_KOREAN_NAME } },
};

export const LongUnbrokenName: Story = {
  args: { product: { ...PRODUCT, name: LONG_UNBROKEN_NAME } },
};

export const EmojiName: Story = {
  args: { product: { ...PRODUCT, name: EMOJI_NAME } },
};

export const DragPreview: Story = {
  args: { product: { ...PRODUCT, name: LONG_KOREAN_NAME }, onStatusChange: undefined, onEdit: undefined, onDelete: undefined },
};

export const MixedNameLengths: Story = {
  render: function Render(args) {
    return (
      <ProductList>
        {PRODUCT_NAMES.map((name, index) => (
          <ProductCard key={name} {...args} product={{ ...args.product, id: index, name }} />
        ))}
      </ProductList>
    );
  },
};
