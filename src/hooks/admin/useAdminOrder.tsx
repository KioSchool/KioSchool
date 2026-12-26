import { useSetAtom } from 'jotai';
import useApi from '@hooks/useApi';
import { Order, OrderProduct, OrderStatus, OrderSessionWithOrder } from '@@types/index';
import { adminOrdersAtom } from '@jotai/admin/atoms';
import { notifyActionFailure } from '@utils/actionFailure';

interface FetchOrdersParams {
  workspaceId: number;
  startDate: string;
  endDate: string;
  tableNumber?: number;
  statuses?: OrderStatus[];
}

function useAdminOrder(workspaceId: string | undefined) {
  const { adminApi } = useApi();
  const setOrders = useSetAtom(adminOrdersAtom);

  const fetchAllOrders = () => {
    adminApi.get<Order[]>('/orders', { params: { workspaceId } }).then((response) => {
      setOrders(response.data);
    });
  };

  const fetchOrders = (params: Omit<FetchOrdersParams, 'workspaceId'>) => {
    return adminApi
      .get<Order[]>('/orders', {
        params: {
          ...params,
          workspaceId: workspaceId,
          statuses: params.statuses?.join(','),
        },
      })
      .then((response) => {
        setOrders(response.data);
        return response;
      });
  };

  const fetchRealTimeOrders = () => {
    adminApi.get<Order[]>('/orders/realtime', { params: { workspaceId } }).then((response) => {
      setOrders(response.data);
    });
  };

  // 성공 여부를 돌려준다. 결제 확인 토스트와 되돌리기는 서버가 받아들인 뒤에만 띄워야 한다
  const changeOrderStatus = (orderId: number, status: OrderStatus, failureMessage: string) =>
    adminApi
      .post<Order>('/order/status', { orderId, workspaceId, status })
      .then(() => true)
      .catch((error) => {
        notifyActionFailure(error, failureMessage);
        return false;
      });

  const payOrder = (orderId: number) => changeOrderStatus(orderId, OrderStatus.PAID, '결제 완료로 바꾸지 못했습니다. 잠시 후 다시 시도해 주세요.');

  const serveOrder = (orderId: number) => changeOrderStatus(orderId, OrderStatus.SERVED, '서빙 완료로 바꾸지 못했습니다. 잠시 후 다시 시도해 주세요.');

  const cancelOrder = (orderId: number) => {
    const userInput = confirm('정말로 주문을 취소하시겠습니까?');
    if (!userInput) return;

    changeOrderStatus(orderId, OrderStatus.CANCELLED, '주문을 취소하지 못했습니다. 잠시 후 다시 시도해 주세요.');
  };

  const cancelPracticeOrder = (orderId: number) =>
    changeOrderStatus(orderId, OrderStatus.CANCELLED, '연습 주문을 취소하지 못했습니다. 실시간 주문 조회에서 주문을 눌러 취소해 주세요.');

  const refundOrder = (orderId: number) =>
    changeOrderStatus(orderId, OrderStatus.NOT_PAID, '결제 완료를 되돌리지 못했습니다. 주문 상세에서 다시 시도해 주세요.');

  const applyOrderProduct = (updatedProduct: OrderProduct) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) => {
        if (!order.orderProducts.some((orderProduct) => orderProduct.id === updatedProduct.id)) return order;
        return { ...order, orderProducts: order.orderProducts.map((orderProduct) => (orderProduct.id === updatedProduct.id ? updatedProduct : orderProduct)) };
      }),
    );
  };

  // 바뀐 상품을 돌려주고, 실패하면 null을 돌려준다
  const updateServedCount = (url: string, body: Record<string, number>, failureMessage: string) =>
    adminApi
      .put<OrderProduct>(url, { workspaceId, ...body })
      .then((response) => {
        applyOrderProduct(response.data);
        return response.data;
      })
      .catch((error) => {
        notifyActionFailure(error, failureMessage);
        return null;
      });

  const updateOrderProductCount = (orderProductId: number, servedCount: number) =>
    updateServedCount('/order/product', { orderProductId, servedCount }, '서빙 수량을 바꾸지 못했습니다. 잠시 후 다시 시도해 주세요.');

  const updateOrderProductComponentCount = (orderProductComponentId: number, servedCount: number) =>
    updateServedCount(
      '/order/product/component',
      { orderProductComponentId, servedCount },
      '구성품 서빙 수량을 바꾸지 못했습니다. 잠시 후 다시 시도해 주세요.',
    );

  const fetchOrderSession = (orderSessionId: number, options: { skipGlobalLoading?: boolean } = {}) => {
    return adminApi.get<Order[]>('/order/session', { params: { workspaceId, orderSessionId }, skipGlobalLoading: options.skipGlobalLoading });
  };

  const fetchOrderSessions = (props: { targetDate: string; includeGhost?: boolean }) => {
    return adminApi.get<OrderSessionWithOrder[]>('/orders/sessions', { params: { ...props, workspaceId } });
  };

  return {
    fetchAllOrders,
    payOrder,
    serveOrder,
    cancelOrder,
    cancelPracticeOrder,
    fetchTodayOrders: fetchRealTimeOrders,
    fetchOrders,
    refundOrder,
    updateOrderProductCount,
    updateOrderProductComponentCount,
    fetchOrderSession,
    fetchOrderSessions,
  };
}

export default useAdminOrder;
