import { AdminProduct, Product, SetProductComponentRequest } from '@@types/index';
import { SetProductComponentFormValue, SetProductFormValue } from '@@types/setProduct';

export const MIN_SET_SALE_PRICE = 1;
export const MIN_SET_COMPONENT_QUANTITY = 1;
// 개수와 수량 상한은 서버 SetProductValidator와 같은 값이다
export const MAX_SET_COMPONENT_QUANTITY = 999;
export const MAX_SET_COMPONENT_COUNT = 30;

// 손님 상품 응답의 status는 연결 메뉴 품절까지 반영한 값이다
export function toCustomerProduct(product: AdminProduct): Product {
  return { ...product, status: product.effectiveStatus };
}

export function parseSetPrice(value: string): number | null {
  const trimmedValue = value.trim();
  if (!/^\d+$/.test(trimmedValue)) return null;

  const price = Number(trimmedValue);
  return Number.isSafeInteger(price) ? price : null;
}

export function getSetSalePrice(originalPrice: number, discountPrice: number): number {
  return originalPrice - discountPrice;
}

export function getSetDiscountRate(originalPrice: number, discountPrice: number): number {
  if (originalPrice <= 0 || discountPrice <= 0) return 0;
  return Math.round((discountPrice / originalPrice) * 100);
}

// 연결하지 않은 구성품은 가격을 알 수 없어 합계에서 빠지므로 정가 힌트로만 쓴다
export function getLinkedComponentsPrice(components: SetProductComponentFormValue[], products: AdminProduct[]): number {
  return components.reduce((total, component) => {
    const linkedProduct = products.find((product) => product.id === component.conditionProductId);
    if (!linkedProduct) return total;
    return total + linkedProduct.price * component.quantity;
  }, 0);
}

export function clampSetComponentQuantity(quantity: number): number {
  return Math.min(Math.max(quantity, MIN_SET_COMPONENT_QUANTITY), MAX_SET_COMPONENT_QUANTITY);
}

export function createEmptySetComponent(key: string): SetProductComponentFormValue {
  return {
    key,
    name: '',
    quantity: MIN_SET_COMPONENT_QUANTITY,
    conditionProductId: null,
  };
}

export function validateSetProductForm(value: SetProductFormValue): string | null {
  if (!value.image.url && !value.image.file) return '세트 이미지를 등록해주세요.';
  if (!value.name.trim() || !value.description.trim()) return '세트 이름과 설명을 입력해주세요.';

  const originalPrice = parseSetPrice(value.originalPrice);
  const discountPrice = parseSetPrice(value.discountPrice);
  if (originalPrice === null || discountPrice === null) return '기존 금액과 할인 금액은 0 이상의 정수로 입력해주세요.';
  if (discountPrice > originalPrice) return '할인 금액은 기존 금액보다 클 수 없습니다.';
  if (getSetSalePrice(originalPrice, discountPrice) < MIN_SET_SALE_PRICE) return '최종 판매가는 1원 이상이어야 합니다.';
  if (value.components.length === 0) return '제공 구성은 한 개 이상 등록해주세요.';

  if (value.components.length > MAX_SET_COMPONENT_COUNT) return `제공 구성은 ${MAX_SET_COMPONENT_COUNT}개까지 등록할 수 있습니다.`;

  const hasInvalidComponent = value.components.some(
    (component) => !component.name.trim() || !Number.isInteger(component.quantity) || component.quantity < MIN_SET_COMPONENT_QUANTITY,
  );
  if (hasInvalidComponent) return '모든 구성품의 이름과 1개 이상의 수량을 입력해주세요.';

  const hasExceededQuantity = value.components.some((component) => component.quantity > MAX_SET_COMPONENT_QUANTITY);
  if (hasExceededQuantity) return `구성품 수량은 ${MAX_SET_COMPONENT_QUANTITY}개까지 입력할 수 있습니다.`;

  return null;
}

export function toSetProductComponentRequests(components: SetProductComponentFormValue[]): SetProductComponentRequest[] {
  return components.map(({ name, quantity, conditionProductId }) => ({
    name: name.trim(),
    quantity,
    conditionProductId,
  }));
}
