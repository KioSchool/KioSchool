import { css } from '@emotion/react';
import styled from '@emotion/styled';
import _ from 'lodash';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import { Product, ProductCategory, ProductStatus } from '@@types/index';

const DEFAULT_CATEGORY_LABEL = '기본 메뉴';

const Container = styled.div`
  width: 100%;
  padding: 0 10px;
  box-sizing: border-box;
  gap: 8px;
  overflow-x: auto;
  white-space: nowrap;
  border-top: 6px solid ${Color.LIGHT_GREY};
  border-bottom: 1px solid ${Color.LIGHT_GREY};
  ${rowFlex({ align: 'center' })}

  &::-webkit-scrollbar {
    display: none;
  }
`;

const Badge = styled.span<{ isActive: boolean }>`
  padding: 10px;
  border-bottom: 3px solid transparent;
  ${({ isActive }) =>
    isActive &&
    css`
      border-bottom-color: ${Color.KIO_ORANGE};
      color: ${Color.KIO_ORANGE};
      font-weight: 600;
    `}
`;

interface PreviewCategoryBadgesProps {
  categories: ProductCategory[];
  products: Product[];
}

function PreviewCategoryBadges({ categories, products }: PreviewCategoryBadgesProps) {
  const sellableProducts = products.filter((product) => product.status === ProductStatus.SELLING);
  const productsByCategoryId = _.groupBy<Product>(sellableProducts, (product) => product.productCategory?.id);
  const badges = categories
    .filter((category) => productsByCategoryId[category.id])
    .map((category) => ({ key: `category_${category.id}`, label: category.name }));

  if (productsByCategoryId.undefined) {
    badges.push({ key: 'category_default', label: DEFAULT_CATEGORY_LABEL });
  }

  return (
    <Container>
      {badges.map(({ key, label }, index) => (
        <Badge key={key} isActive={index === 0}>
          {label}
        </Badge>
      ))}
    </Container>
  );
}

export default PreviewCategoryBadges;
