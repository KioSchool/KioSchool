import { useRef } from 'react';
import { Order, OrderProduct } from '@@types/index';
import useAdminOrder from '@hooks/admin/useAdminOrder';
import { isComponentServed } from '@utils/orderProduct';

interface ServeRequest {
  orderProductId: number;
  componentId?: number;
  delta: 1 | -1;
}

function useServeOrderProduct(workspaceId: string | undefined, order: Order) {
  const { updateOrderProductCount, updateOrderProductComponentCount } = useAdminOrder(workspaceId);
  const requestsRef = useRef<ServeRequest[]>([]);
  const isSendingRef = useRef(false);
  const orderRef = useRef(order);
  orderRef.current = order;

  const sendRequest = async (orderProduct: OrderProduct, { componentId, delta }: ServeRequest): Promise<OrderProduct | null> => {
    if (componentId === undefined) {
      const isAtLimit = delta > 0 ? orderProduct.isServed : orderProduct.servedCount === 0;
      return isAtLimit ? orderProduct : updateOrderProductCount(orderProduct.id, orderProduct.servedCount + delta);
    }

    const component = orderProduct.components?.find((item) => item.id === componentId);
    if (!component) return orderProduct;

    const isAtLimit = delta > 0 ? isComponentServed(component) : component.servedCount === 0;
    return isAtLimit ? orderProduct : updateOrderProductComponentCount(component.id, component.servedCount + delta);
  };

  // 서버는 증감이 아니라 최종 수량을 받는다. 응답 전에 또 누르면 같은 수량을 다시 보내게 되므로, 하나씩 보내고 응답받은 수량에 더한다
  const serve = async (request: ServeRequest) => {
    requestsRef.current.push(request);
    if (isSendingRef.current) return;

    isSendingRef.current = true;
    const latestProducts = new Map(orderRef.current.orderProducts.map((orderProduct) => [orderProduct.id, orderProduct]));

    for (let next = requestsRef.current.shift(); next; next = requestsRef.current.shift()) {
      const orderProduct = latestProducts.get(next.orderProductId);
      const updatedProduct = orderProduct ? await sendRequest(orderProduct, next) : null;
      if (updatedProduct) latestProducts.set(updatedProduct.id, updatedProduct);
      else requestsRef.current = [];
    }

    isSendingRef.current = false;
  };

  return { serve };
}

export default useServeOrderProduct;
