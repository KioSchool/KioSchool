import styled from '@emotion/styled';
import { OrderCardDivider } from '@components/user/order/orderCardStyles';
import { menuLastSectionStyle, MenuCategoryTitle, MenuList, MenuProductItem, menuSectionStyle } from '@components/user/order/orderMenuStyles';
import ProductCard from '@components/user/product/ProductCard';
import { Product, ProductCategory, ProductStatus } from '@@types/index';
import { groupProductsByCategory } from '@utils/productCategoryGroups';

const Container = styled(MenuList)`
  pointer-events: none;
`;

const CategorySection = styled.div<{ isLastElement: boolean }>`
  ${menuSectionStyle}
  ${({ isLastElement }) => isLastElement && menuLastSectionStyle}
`;

interface PreviewProductListProps {
  categories: ProductCategory[];
  products: Product[];
}

function PreviewProductList({ categories, products }: PreviewProductListProps) {
  const productsToShow = products.filter((product) => product.status !== ProductStatus.HIDDEN);
  const categoryGroups = groupProductsByCategory(categories, productsToShow);

  return (
    <Container>
      {categoryGroups.map((group, index) => (
        <CategorySection key={group.key} isLastElement={index === categoryGroups.length - 1}>
          <MenuCategoryTitle>{group.title}</MenuCategoryTitle>
          {group.products.map((product, productIndex) => (
            <MenuProductItem key={product.id}>
              <ProductCard product={product} quantity={0} />
              {productIndex !== group.products.length - 1 && <OrderCardDivider />}
            </MenuProductItem>
          ))}
        </CategorySection>
      ))}
    </Container>
  );
}

export default PreviewProductList;
