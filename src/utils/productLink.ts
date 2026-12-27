import uniqBy from 'lodash/uniqBy';
import { AdminConditionProduct, AdminProduct, AdminSetComponent, ProductStatus, ProductType } from '@@types/index';
import { withObjectParticle } from './koreanParticle';

export const PRODUCT_LINK_TONE = {
  DEFAULT: 'DEFAULT',
  SOLD_OUT: 'SOLD_OUT',
  EMPTY: 'EMPTY',
} as const;

export type ProductLinkTone = typeof PRODUCT_LINK_TONE[keyof typeof PRODUCT_LINK_TONE];

export interface ProductLinkItem {
  key: string;
  name: string;
  // 연결 안 한 구성품은 null이다
  status: ProductStatus | null;
}

export interface ProductLinkInfo {
  tone: ProductLinkTone;
  label: string;
  title: string;
  items: ProductLinkItem[];
  notices: string[];
}

function getConditionProducts(components: AdminSetComponent[]): AdminConditionProduct[] {
  const conditionProducts = components.flatMap((component) => component.conditionProduct ?? []);
  return uniqBy(conditionProducts, 'id');
}

function getUnlinkedItem(components: AdminSetComponent[]): ProductLinkItem[] {
  const names = components
    .filter((component) => !component.conditionProduct)
    .map((component) => (component.quantity > 1 ? `${component.name} ${component.quantity}개` : component.name));

  if (names.length === 0) return [];
  return [{ key: 'unlinked', name: names.join(' · '), status: null }];
}

function getSoldOutLabel(names: string[]): string {
  if (names.length === 1) return `${names[0]} 품절로 자동 품절`;
  return `${names[0]} 외 ${names.length - 1}개 품절로 자동 품절`;
}

function getSetLinkInfo(product: AdminProduct): ProductLinkInfo {
  const conditionProducts = getConditionProducts(product.components);
  if (conditionProducts.length === 0) {
    return {
      tone: PRODUCT_LINK_TONE.EMPTY,
      label: '연결 메뉴 없음',
      title: '연결 메뉴 없음',
      items: [],
      notices: ['따라 품절되는 메뉴가 없어 직접 품절해야 해요'],
    };
  }

  const toItem = ({ id, name, status }: AdminConditionProduct): ProductLinkItem => ({ key: String(id), name, status });
  const soldOutProducts = conditionProducts.filter((conditionProduct) => conditionProduct.status === ProductStatus.SOLD_OUT);
  const isAutomaticallySoldOut = product.status === ProductStatus.SELLING && product.effectiveStatus === ProductStatus.SOLD_OUT;

  if (isAutomaticallySoldOut && soldOutProducts.length > 0) {
    const names = soldOutProducts.map(({ name }) => name);
    const target = names.length === 1 ? withObjectParticle(names[0]) : '모두';

    return {
      tone: PRODUCT_LINK_TONE.SOLD_OUT,
      label: getSoldOutLabel(names),
      title: '품절된 연결 메뉴',
      items: soldOutProducts.map(toItem),
      notices: [`${target} 다시 판매하면 돌아와요`],
    };
  }

  return {
    tone: PRODUCT_LINK_TONE.DEFAULT,
    label: `연결 메뉴 ${conditionProducts.length}개`,
    title: '연결 메뉴',
    items: [...conditionProducts.map(toItem), ...getUnlinkedItem(product.components)],
    notices: ['연결 메뉴가 품절되면 세트도 자동 품절돼요'],
  };
}

function getSingleLinkInfo(product: AdminProduct): ProductLinkInfo | null {
  if (product.linkedSets.length === 0) return null;

  const items = product.linkedSets.map(({ id, name, effectiveStatus }) => ({ key: String(id), name, status: effectiveStatus }));
  const soldOutItems = items.filter((item) => item.status === ProductStatus.SOLD_OUT);

  if (product.status === ProductStatus.SOLD_OUT && soldOutItems.length > 0) {
    return {
      tone: PRODUCT_LINK_TONE.SOLD_OUT,
      label: `세트 ${soldOutItems.length}개도 같이 품절`,
      title: '같이 품절된 세트',
      items: soldOutItems,
      notices: [`${withObjectParticle(product.name)} 다시 판매하면 세트도 돌아와요`],
    };
  }

  const sellingSetCount = items.filter((item) => item.status === ProductStatus.SELLING).length;
  const soldOutNotice = sellingSetCount > 0 ? [`품절하면 판매 중인 세트 ${sellingSetCount}개도 같이 품절돼요`] : [];

  return {
    tone: PRODUCT_LINK_TONE.DEFAULT,
    label: `세트 ${items.length}개에 들어감`,
    title: '들어간 세트',
    items,
    notices: [...soldOutNotice, '세트에서 빼야 삭제할 수 있어요'],
  };
}

export function getProductLinkInfo(product: AdminProduct): ProductLinkInfo | null {
  if (product.type === ProductType.SET) return getSetLinkInfo(product);
  return getSingleLinkInfo(product);
}
