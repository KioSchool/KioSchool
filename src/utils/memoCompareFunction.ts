import { Order, OrderProduct } from '@@types/index';

// 구성품 서빙은 세트 서빙 수를 바꾸지 않을 수 있으므로 구성품 서빙 수까지 비교해야 화면이 갱신된다
const areOrderProductsEquivalent = (prevProduct: OrderProduct, nextProduct: OrderProduct) => {
  if (prevProduct.servedCount !== nextProduct.servedCount) return false;

  const prevComponents = prevProduct.components ?? [];
  const nextComponents = nextProduct.components ?? [];
  if (prevComponents.length !== nextComponents.length) return false;

  return prevComponents.every((prevComponent, index) => prevComponent.servedCount === nextComponents[index].servedCount);
};

export const areOrdersEquivalent = (prevOrder: Order, nextOrder: Order) => {
  if (prevOrder.id !== nextOrder.id) return false;
  if (prevOrder.status !== nextOrder.status) return false;
  if (prevOrder.orderProducts.length !== nextOrder.orderProducts.length) return false;

  return prevOrder.orderProducts.every((prevProduct, index) => areOrderProductsEquivalent(prevProduct, nextOrder.orderProducts[index]));
};
