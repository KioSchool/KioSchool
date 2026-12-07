import { css } from '@emotion/react';
import styled from '@emotion/styled';
import _ from 'lodash';
import { OrderCardDivider } from '@components/user/order/orderCardStyles';
import ProductCard from '@components/user/product/ProductCard';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import { Product, ProductCategory, ProductStatus } from '@@types/index';

const DEFAULT_CATEGORY_TITLE = '기본메뉴';

const Container = styled.div`
  box-sizing: border-box;
  width: 100%;
  padding: 0 20px;
  pointer-events: none;
`;

const CategorySection = styled.div<{ isLastElement: boolean }>`
  padding: 17px 0 10px 0;
  border-bottom: 7px solid ${Color.LIGHT_GREY};
  ${({ isLastElement }) =>
    isLastElement &&
    css`
      border-bottom-color: transparent;
    `}
`;

const CategoryTitle = styled.div`
  font-size: 20px;
  font-weight: 700;
  color: ${Color.TEXT_STRONG};
  padding: 10px 0;
`;

const ProductContainer = styled.div`
  width: 100%;
`;

const PlaceHolder = styled.div`
  height: 130px;
  width: 100%;
  color: ${Color.GREY};
  padding-bottom: 15px;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

interface PreviewProductListProps {
  categories: ProductCategory[];
  products: Product[];
}

function PreviewProductList({ categories, products }: PreviewProductListProps) {
  const productsToShow = products.filter((product) => product.status !== ProductStatus.HIDDEN);
  const productsByCategoryId = _.groupBy<Product>(productsToShow, (product) => product.productCategory?.id);
  const sections = categories
    .filter((category) => productsByCategoryId[category.id])
    .map((category) => ({ key: `category_${category.id}`, title: category.name, products: productsByCategoryId[category.id] }));

  if (productsByCategoryId.undefined) {
    sections.push({ key: 'category_default', title: DEFAULT_CATEGORY_TITLE, products: productsByCategoryId.undefined });
  }

  if (sections.length === 0) {
    return <PlaceHolder>현재 판매 중인 상품이 없습니다.</PlaceHolder>;
  }

  return (
    <Container>
      {sections.map((section, sectionIndex) => (
        <CategorySection key={section.key} isLastElement={sectionIndex === sections.length - 1}>
          <CategoryTitle>{section.title}</CategoryTitle>
          {section.products.map((product, productIndex) => (
            <ProductContainer key={product.id}>
              <ProductCard product={product} quantity={0} />
              {productIndex !== section.products.length - 1 && <OrderCardDivider />}
            </ProductContainer>
          ))}
        </CategorySection>
      ))}
    </Container>
  );
}

export default PreviewProductList;
