import { useCallback, useEffect, useRef, useState } from 'react';
import { Order } from '@@types/index';
import useAdminOrder from '@hooks/admin/useAdminOrder';

const AUTO_REFRESH_INTERVAL = 60000;

export default function useTableOrders(workspaceId: string | undefined, orderSessionId: number | undefined) {
  const { fetchOrderSession } = useAdminOrder(String(workspaceId));
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const currentSessionIdRef = useRef(orderSessionId);

  const fetchOrders = useCallback(() => {
    if (!orderSessionId) {
      setOrders([]);
      return;
    }

    setIsLoading(true);
    fetchOrderSession(orderSessionId)
      .then((response) => {
        // 테이블을 바꾼 뒤 늦게 도착한 앞 테이블 응답은 버린다
        if (currentSessionIdRef.current === orderSessionId) setOrders(response.data);
      })
      .catch((error) => console.error('테이블 주문을 가져오는 중 오류 발생:', error))
      .finally(() => setIsLoading(false));
  }, [orderSessionId]);

  useEffect(() => {
    currentSessionIdRef.current = orderSessionId;
    // 새 테이블 주문을 받기 전까지(받다 실패해도) 앞 테이블 주문이 남아 계산서에 섞이지 않게 비운다
    setOrders([]);
    fetchOrders();
    const intervalId = setInterval(fetchOrders, AUTO_REFRESH_INTERVAL);
    return () => clearInterval(intervalId);
  }, [fetchOrders]);

  return { orders, fetchOrders, isLoading };
}
