import { useCallback, useEffect, useState } from 'react';
import type { Recap } from '@@types/festivalPass';
import { RECAP_POLLING_INTERVAL_MS } from '@constants/festivalPass';
import useApi from '@hooks/useApi';
import { notifyActionFailure } from '@utils/actionFailure';

/** 처음 열 때 만들기를 요청하고, 다 만들어질 때까지 5초마다 확인한다 */
function useRecap(workspaceId: number, startDate: string) {
  const { adminApi } = useApi();
  const [recap, setRecap] = useState<Recap | null>(null);
  const [hasError, setHasError] = useState(false);

  const createRecap = useCallback(() => {
    setHasError(false);
    return adminApi
      .post<Recap>('/recap', null, { params: { workspaceId, startDate }, skipGlobalLoading: true })
      .then((res) => setRecap(res.data))
      .catch((error) => {
        setHasError(true);
        notifyActionFailure(error, 'RECAP을 만들지 못했습니다. 잠시 후 다시 시도해 주세요.');
      });
  }, [adminApi, startDate, workspaceId]);

  const fetchRecap = useCallback(() => {
    return adminApi
      .get<Recap>('/recap', { params: { workspaceId, startDate }, skipGlobalLoading: true })
      .then((res) => {
        setRecap(res.data);
        return res.data;
      })
      .catch((error) => {
        console.error('Failed to fetch recap:', error);
        setHasError(true);
        return null;
      });
  }, [adminApi, startDate, workspaceId]);

  useEffect(() => {
    fetchRecap().then((loadedRecap) => {
      if (loadedRecap?.status === 'NOT_CREATED') createRecap();
    });
  }, [createRecap, fetchRecap]);

  const isCreating = recap?.status === 'CREATING';
  useEffect(() => {
    if (!isCreating) return undefined;
    const timer = setInterval(fetchRecap, RECAP_POLLING_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [fetchRecap, isCreating]);

  return { recap, hasError, createRecap };
}

export default useRecap;
