import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import { API_TIMEOUT_MS, HEALTH_CHECK_PATH } from '@constants/network';
import { SERVER_INDEPENDENT_ROUTES } from '@constants/routes';
import { URLS } from '@constants/urls';

interface ServerHealthStatus {
  isServerHealthy: boolean;
  isChecking: boolean;
  error: string | null;
}

function getServerErrorMessage(error: any): string {
  if (error.code === 'ECONNABORTED') return '서버 응답 시간이 초과되었습니다.';
  if (error.code === 'ERR_NETWORK') return '네트워크 연결에 문제가 있습니다.';
  if (error.response?.status >= 500) return '서버에 일시적인 문제가 발생했습니다.';
  return '서버에 연결할 수 없습니다.';
}

function useServerHealth() {
  const { pathname } = useLocation();
  const isServerRequired = !SERVER_INDEPENDENT_ROUTES.includes(pathname);
  const hasCheckedRef = useRef(false);
  const [status, setStatus] = useState<ServerHealthStatus>({
    isServerHealthy: true,
    isChecking: false,
    error: null,
  });

  const checkServerHealth = async (): Promise<boolean> => {
    try {
      setStatus((prev) => ({ ...prev, isChecking: true }));

      // userApi를 쓰면 실패 때 인터셉터 프로브가 health를 한 번 더 부르고, 0.5초가 넘으면 로딩 모달도 띄운다
      await axios.get(`${URLS.API.USER}${HEALTH_CHECK_PATH}`, {
        withCredentials: true,
        timeout: API_TIMEOUT_MS,
        validateStatus: (statusCode) => statusCode < 500,
      });

      setStatus((prev) => ({
        ...prev,
        isServerHealthy: true,
        isChecking: false,
        error: null,
      }));

      return true;
    } catch (error: any) {
      const errorMessage = getServerErrorMessage(error);

      setStatus((prev) => ({
        ...prev,
        isServerHealthy: false,
        isChecking: false,
        error: errorMessage,
      }));

      return false;
    }
  };

  const manualRetry = () => {
    checkServerHealth();
  };

  useEffect(() => {
    if (!isServerRequired || hasCheckedRef.current) return;

    hasCheckedRef.current = true;
    checkServerHealth();
  }, [isServerRequired]);

  return {
    ...status,
    isServerHealthy: status.isServerHealthy || !isServerRequired,
    checkServerHealth,
    manualRetry,
  };
}

export default useServerHealth;
