import groupBy from 'lodash/groupBy';
import { Product, ProductCategory } from '@@types/index';

export const DEFAULT_CATEGORY_KEY = 'category_default';
export const DEFAULT_CATEGORY_TITLE = '기본메뉴';
export const DEFAULT_CATEGORY_BADGE_LABEL = '기본 메뉴';

export interface ProductCategoryGroup {
  key: string;
  title: string;
  products: Product[];
}

// key는 손님 화면에서 카테고리 배지가 스크롤해 갈 메뉴 묶음의 이름으로 쓴다.
export const groupProductsByCategory = (categories: ProductCategory[], products: Product[]): ProductCategoryGroup[] => {
  const productsByCategoryId = groupBy<Product>(products, (product) => product.productCategory?.id);
  const groups = categories
    .filter((category) => productsByCategoryId[category.id])
    .map((category) => ({ key: `category_${category.id}`, title: category.name, products: productsByCategoryId[category.id] }));

  if (productsByCategoryId.undefined) {
    groups.push({ key: DEFAULT_CATEGORY_KEY, title: DEFAULT_CATEGORY_TITLE, products: productsByCategoryId.undefined });
  }

  return groups;
};
