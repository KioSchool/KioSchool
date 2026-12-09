import styled from '@emotion/styled';
import { categoryBadgeActiveStyle, categoryBadgeListStyle, categoryBadgeStyle } from '@components/user/order/orderMenuStyles';
import { Product, ProductCategory, ProductStatus } from '@@types/index';
import { DEFAULT_CATEGORY_BADGE_LABEL, DEFAULT_CATEGORY_KEY, groupProductsByCategory, ProductCategoryGroup } from '@utils/productCategoryGroups';

const Container = styled.div`
  ${categoryBadgeListStyle}
`;

const Badge = styled.span<{ isActive: boolean }>`
  ${categoryBadgeStyle}
  ${({ isActive }) => isActive && categoryBadgeActiveStyle}
`;

const getBadgeLabel = (group: ProductCategoryGroup) => {
  if (group.key === DEFAULT_CATEGORY_KEY) {
    return DEFAULT_CATEGORY_BADGE_LABEL;
  }

  return group.title;
};

interface PreviewCategoryBadgesProps {
  categories: ProductCategory[];
  products: Product[];
}

function PreviewCategoryBadges({ categories, products }: PreviewCategoryBadgesProps) {
  const sellableProducts = products.filter((product) => product.status === ProductStatus.SELLING);
  const categoryGroups = groupProductsByCategory(categories, sellableProducts);

  return (
    <Container>
      {categoryGroups.map((group, index) => (
        <Badge key={group.key} isActive={index === 0}>
          {getBadgeLabel(group)}
        </Badge>
      ))}
    </Container>
  );
}

export default PreviewCategoryBadges;
