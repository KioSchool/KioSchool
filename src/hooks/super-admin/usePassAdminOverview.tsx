import { useCallback, useEffect, useState } from 'react';
import type { FestivalPassSeason, FestivalPassSummary, PendingDeposit } from '@@types/festivalPassAdmin';
import useVisiblePolling from '@hooks/common/useVisiblePolling';
import { notifyActionFailure } from '@utils/actionFailure';
import useSuperAdminFestivalPass from './useSuperAdminFestivalPass';

// 기다린 시간을 분 단위로 보여 줘서 1분마다 맞춘다
const POLLING_INTERVAL_MS = 60 * 1000;

interface PassAdminOverview {
  summary: FestivalPassSummary;
  deposits: PendingDeposit[];
  seasons: FestivalPassSeason[];
  loadedAt: Date;
}

function usePassAdminOverview() {
  const { fetchSummary, fetchDeposits, fetchSeasons } = useSuperAdminFestivalPass();
  const [overview, setOverview] = useState<PassAdminOverview | null>(null);
  const [hasError, setHasError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let isStale = false;
    Promise.all([fetchSummary(), fetchDeposits(), fetchSeasons()])
      .then(([summary, deposits, seasons]) => {
        if (isStale) return;
        setOverview({ summary, deposits, seasons, loadedAt: new Date() });
        setHasError(false);
      })
      .catch((error) => {
        if (isStale) return;
        setHasError(true);
        notifyActionFailure(error, '확인할 입금을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.');
      });
    return () => {
      isStale = true;
    };
  }, [fetchSummary, fetchDeposits, fetchSeasons, reloadKey]);

  const reload = useCallback(() => setReloadKey((prev) => prev + 1), []);

  useVisiblePolling(reload, POLLING_INTERVAL_MS);

  return { overview, hasError, reloadKey, reload };
}

export default usePassAdminOverview;
