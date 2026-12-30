import type { MenuPrice, PopularMenu } from '@@types/festivalPass';

const TEN = 10;
const HUNDRED = 100;

export interface ComparedMenuPrice extends MenuPrice {
  priceP25: number;
  priceP75: number;
}

export const isComparedMenu = (menu: MenuPrice): menu is ComparedMenuPrice => menu.priceP25 !== null && menu.priceP75 !== null;

export const isExpensiveMenu = ({ price, priceP75 }: ComparedMenuPrice): boolean => price > priceP75;

export const isCheapMenu = ({ price, priceP25 }: ComparedMenuPrice): boolean => price < priceP25;

const getPriceGap = ({ price, priceP75 }: ComparedMenuPrice): number => (price - priceP75) / priceP75;

/** 다른 주점보다 많이 비싼 메뉴가 먼저 온다 */
export const getComparedMenus = (menus: MenuPrice[]): ComparedMenuPrice[] => menus.filter(isComparedMenu).sort((a, b) => getPriceGap(b) - getPriceGap(a));

/** 팔린 메뉴 10개 중 1개꼴 */
export function getQuantityShareLabel({ quantityShare }: PopularMenu): string {
  const countInTen = Math.round(quantityShare * TEN);
  if (countInTen >= 1) return `팔린 메뉴 ${TEN}개 중 ${countInTen}개꼴`;
  return `팔린 메뉴 ${HUNDRED}개 중 ${Math.max(1, Math.round(quantityShare * HUNDRED))}개꼴`;
}
