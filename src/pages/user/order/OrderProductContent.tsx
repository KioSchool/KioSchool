import styled from '@emotion/styled';
import { useAtomValue } from 'jotai';
import { Element } from 'react-scroll';
import { ProductStatus } from '@@types/index';
import OrderFooter from '@components/user/order/OrderFooter';
import { OrderCardDivider } from '@components/user/order/orderCardStyles';
import { menuLastSectionStyle, MenuCategoryTitle, MenuList, MenuProductItem, menuSectionStyle } from '@components/user/order/orderMenuStyles';
import ProductCard from '@components/user/product/ProductCard';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { userCategoriesAtom, userOrderBasketAtom, userProductsAtom } from '@jotai/user/atoms';
import { groupProductsByCategory } from '@utils/productCategoryGroups';

const MainContent = styled.div`
  width: 100%;
  ${colFlex({ align: 'center' })}
`;

const CategoryProduct = styled(Element, {
  shouldForwardProp: (prop) => prop !== 'isLastElement',
})<{ isLastElement: boolean }>`
  ${menuSectionStyle}
  ${({ isLastElement }) => isLastElement && menuLastSectionStyle}
`;

const PlaceHolder = styled.div`
  height: 130px;
  width: 100%;
  color: ${Color.GREY};
  padding-bottom: 15px;
  ${rowFlex({ justify: 'center', align: 'center' })};
`;

function OrderProductContent() {
  const rawProductCategories = useAtomValue(userCategoriesAtom);
  const rawProducts = useAtomValue(userProductsAtom);
  const orderBasket = useAtomValue(userOrderBasketAtom);
  const productsToShow = rawProducts.filter((it) => it.status !== ProductStatus.HIDDEN);
  const categoryGroups = groupProductsByCategory(rawProductCategories, productsToShow);

  if (categoryGroups.length === 0) {
    return (
      <MainContent>
        <PlaceHolder>현재 판매 중인 상품이 없습니다.</PlaceHolder>
        <OrderFooter />
      </MainContent>
    );
  }

  return (
    <MainContent className={'order-content'}>
      <MenuList>
        {categoryGroups.map((group, index) => (
          <CategoryProduct isLastElement={index === categoryGroups.length - 1} name={group.key} key={group.key}>
            <MenuCategoryTitle>{group.title}</MenuCategoryTitle>
            {group.products.map((product, productIndex) => {
              const productInBasket = orderBasket.find((item) => item.productId === product.id);
              const quantity = productInBasket?.quantity || 0;
              const isShowDivider = productIndex !== group.products.length - 1;

              return (
                <MenuProductItem key={`product${product.id}`} className="product-container">
                  <ProductCard product={product} quantity={quantity} />
                  {isShowDivider && <OrderCardDivider />}
                </MenuProductItem>
              );
            })}
          </CategoryProduct>
        ))}
      </MenuList>
      <OrderFooter />
    </MainContent>
  );
}

export default OrderProductContent;
