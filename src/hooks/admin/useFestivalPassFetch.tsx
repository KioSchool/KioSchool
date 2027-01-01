import { useCallback, useEffect, useState } from 'react';
import useApi from '@hooks/useApi';
import { getApiErrorCode, isAxiosCancel } from '@utils/apiError';

interface FetchState<T> {
  requestKey: string;
  path: string;
  data: T | null;
  hasError: boolean;
  errorCode: string | undefined;
}

interface FestivalPassFetchOptions {
  // 조건만 바꿔 다시 부를 때 이전 값을 남겨 화면이 비지 않게 한다
  keepsPreviousData?: boolean;
  // 같은 요청이라도 이 값이 바뀌면 이전 응답을 버리고 다시 부른다
  refreshKey?: string | null;
}

/** path가 null이면 부르지 않는다 */
function useFestivalPassFetch<T>(path: string | null, params: Record<string, string | number | undefined>, options: FestivalPassFetchOptions = {}) {
  const { adminApi } = useApi();
  const [state, setState] = useState<FetchState<T> | null>(null);
  const [fetchTrigger, setFetchTrigger] = useState(0);
  const serializedParams = JSON.stringify(params);
  const requestKey = `${path}:${serializedParams}:${options.refreshKey ?? ''}`;

  useEffect(() => {
    if (!path) return undefined;
    let isStale = false;

    adminApi
      .get<T>(path, { params: JSON.parse(serializedParams), skipGlobalLoading: true })
      .then((res) => {
        if (!isStale) setState({ requestKey, path, data: res.data, hasError: false, errorCode: undefined });
      })
      .catch((error) => {
        if (isStale || isAxiosCancel(error)) return;
        console.error(`Failed to fetch ${path}:`, error);
        setState({ requestKey, path, data: null, hasError: true, errorCode: getApiErrorCode(error) });
      });

    return () => {
      isStale = true;
    };
  }, [adminApi, path, serializedParams, requestKey, fetchTrigger]);

  const refetch = useCallback(() => setFetchTrigger((prev) => prev + 1), []);

  const isCurrent = state?.requestKey === requestKey;
  const canShowPrevious = options.keepsPreviousData === true && state?.path === path;

  return {
    data: (isCurrent || canShowPrevious) && state ? state.data : null,
    isLoading: path !== null && !isCurrent,
    hasError: isCurrent && state.hasError,
    errorCode: isCurrent ? state.errorCode : undefined,
    refetch,
  };
}

export default useFestivalPassFetch;
