import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import type { ReadyRecap, Recap, RecapPosterChoice } from '@@types/festivalPass';
import { RECAP_POLLING_INTERVAL_MS } from '@constants/festivalPass';
import useApi from '@hooks/useApi';
import { notifyActionFailure } from '@utils/actionFailure';

export interface RecapPosterActions {
  redrawPoster: (posterId: number) => Promise<void>;
  selectPoster: (posterId: number, selected: RecapPosterChoice) => Promise<void>;
}

const isRedrawing = (recap: ReadyRecap): boolean => recap.posters.some(({ redrawing }) => redrawing);

// 끝내 그리지 못하면 서버는 새 그림 없이 그리는 중 표시만 내리고 횟수를 돌려준다
const hasFailedRedraw = (previous: Recap | null, current: Recap): boolean =>
  previous?.status === 'READY' &&
  current.status === 'READY' &&
  current.posters.some(({ id, redrawing, redrawnUrl }) => !redrawing && !redrawnUrl && previous.posters.some((poster) => poster.id === id && poster.redrawing));

/** 처음 열 때 만들기를 요청하고, 만들거나 다시 그리는 동안 5초마다 확인한다 */
function useRecap(workspaceId: number, startDate: string) {
  const { adminApi } = useApi();
  const [recap, setRecap] = useState<Recap | null>(null);
  const [hasError, setHasError] = useState(false);
  const recapRef = useRef<Recap | null>(null);

  const updateRecap = useCallback((nextRecap: Recap) => {
    if (hasFailedRedraw(recapRef.current, nextRecap)) toast.error('포스터를 다시 그리지 못했습니다. 다시 그리기 횟수는 줄지 않았습니다.');
    recapRef.current = nextRecap;
    setRecap(nextRecap);
    setHasError(false);
  }, []);

  const createRecap = useCallback(() => {
    setHasError(false);
    return adminApi
      .post<Recap>('/recap', null, { params: { workspaceId, startDate }, skipGlobalLoading: true })
      .then((res) => updateRecap(res.data))
      .catch((error) => {
        setHasError(true);
        notifyActionFailure(error, 'RECAP을 만들지 못했습니다. 잠시 후 다시 시도해 주세요.');
      });
  }, [adminApi, startDate, updateRecap, workspaceId]);

  const fetchRecap = useCallback(() => {
    return adminApi
      .get<Recap>('/recap', { params: { workspaceId, startDate }, skipGlobalLoading: true })
      .then((res) => {
        updateRecap(res.data);
        return res.data;
      })
      .catch((error) => {
        console.error('Failed to fetch recap:', error);
        setHasError(true);
        return null;
      });
  }, [adminApi, startDate, updateRecap, workspaceId]);

  const redrawPoster = (posterId: number) =>
    adminApi
      .post<Recap>(`/recap/posters/${posterId}/redraw`, null, { params: { workspaceId }, skipGlobalLoading: true })
      .then((res) => updateRecap(res.data))
      .catch((error) => notifyActionFailure(error, '다시 그리지 못했습니다. 잠시 후 다시 시도해 주세요.'));

  const selectPoster = (posterId: number, selected: RecapPosterChoice) =>
    adminApi
      .put<Recap>(`/recap/posters/${posterId}/selection`, { selected }, { params: { workspaceId }, skipGlobalLoading: true })
      .then((res) => updateRecap(res.data))
      .catch((error) => notifyActionFailure(error, '그림을 바꾸지 못했습니다. 잠시 후 다시 시도해 주세요.'));

  useEffect(() => {
    fetchRecap().then((loadedRecap) => {
      if (loadedRecap?.status === 'NOT_CREATED') createRecap();
    });
  }, [createRecap, fetchRecap]);

  const isInProgress = recap?.status === 'CREATING' || (recap?.status === 'READY' && isRedrawing(recap));
  useEffect(() => {
    if (!isInProgress) return undefined;
    const timer = setInterval(fetchRecap, RECAP_POLLING_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [fetchRecap, isInProgress]);

  return { recap, hasError, createRecap, redrawPoster, selectPoster };
}

export default useRecap;
