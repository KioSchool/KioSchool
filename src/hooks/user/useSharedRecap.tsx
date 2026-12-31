import { useCallback, useEffect, useState } from 'react';
import type { SharedRecap } from '@@types/festivalPass';
import { API_ERROR_CODES } from '@constants/errorCodes';
import useApi from '@hooks/useApi';
import { isApiErrorCode, isAxiosCancel } from '@utils/apiError';

type SharedRecapState = { kind: 'loading' } | { kind: 'notFound' } | { kind: 'error' } | { kind: 'ready'; recap: SharedRecap };

function useSharedRecap(shareToken: string) {
  const { userApi } = useApi();
  const [state, setState] = useState<SharedRecapState>({ kind: 'loading' });

  const fetchRecap = useCallback(() => {
    setState({ kind: 'loading' });
    userApi
      .get<SharedRecap>(`/recaps/${encodeURIComponent(shareToken)}`, { skipGlobalLoading: true })
      .then(({ data }) => setState({ kind: 'ready', recap: data }))
      .catch((error) => {
        if (isAxiosCancel(error)) return;
        if (isApiErrorCode(error, API_ERROR_CODES.RECAP_NOT_FOUND)) {
          setState({ kind: 'notFound' });
          return;
        }
        console.error('Failed to fetch shared recap:', error);
        setState({ kind: 'error' });
      });
  }, [shareToken, userApi]);

  useEffect(fetchRecap, [fetchRecap]);

  return { state, fetchRecap };
}

export default useSharedRecap;
