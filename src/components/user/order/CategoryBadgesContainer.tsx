import { useRef } from 'react';
import styled from '@emotion/styled';
import { Link } from 'react-scroll';
import { Product, ProductCategory } from '@@types/index';
import { scrollToCategoryBadge } from '@utils/categoryTracking';
import { DEFAULT_CATEGORY_BADGE_LABEL, DEFAULT_CATEGORY_KEY } from '@utils/productCategoryGroups';
import { categoryBadgeActiveStyle, categoryBadgeListStyle, categoryBadgeStyle } from './orderMenuStyles';

const Container = styled.div`
  ${categoryBadgeListStyle}
`;

const CategoryLink = styled(Link)`
  ${categoryBadgeStyle}

  &.active {
    ${categoryBadgeActiveStyle}
  }
`;

interface CategoryBadgesContainerProps {
  productCategories: ProductCategory[];
  productsByCategory: _.Dictionary<Product[]>;
}

function CategoryBadgesContainer({ productCategories, productsByCategory }: CategoryBadgesContainerProps) {
  const duration = 400;
  const offset = -100;
  const isScrolling = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const categoryClick = (categoryId: number) => {
    if (isScrolling.current) return;

    scrollToCategoryBadge(categoryId, containerRef);
  };

  const blockSpy = (categoryId: number) => {
    isScrolling.current = true;
    scrollToCategoryBadge(categoryId, containerRef);
    setTimeout(() => {
      isScrolling.current = false;
    }, duration);
  };

  return (
    <Container className="category-badges-container" ref={containerRef}>
      {productCategories.map(
        (category) =>
          productsByCategory[category.id] && (
            <CategoryLink
              id={`categoryBadge_${category.id}`}
              key={`category_${category.id}`}
              activeClass="active"
              to={`category_${category.id}`}
              spy={true}
              smooth={true}
              offset={offset}
              duration={duration}
              onSetActive={() => {
                categoryClick(category.id);
              }}
              onClick={() => blockSpy(category.id)}
            >
              {category.name}
            </CategoryLink>
          ),
      )}
      {productsByCategory.undefined && (
        <CategoryLink
          id={`categoryBadge_-1`}
          key="category_default"
          activeClass="active"
          to={DEFAULT_CATEGORY_KEY}
          spy={true}
          smooth={true}
          offset={offset}
          duration={duration}
          onSetActive={() => {
            categoryClick(-1);
          }}
          onClick={() => blockSpy(-1)}
        >
          {DEFAULT_CATEGORY_BADGE_LABEL}
        </CategoryLink>
      )}
    </Container>
  );
}

export default CategoryBadgesContainer;
