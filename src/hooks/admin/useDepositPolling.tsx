import { useEffect, useRef } from 'react';
import { DEPOSIT_POLLING } from '@constants/festivalPass';

function getNextInterval(elapsedMs: number): number | null {
  if (elapsedMs < DEPOSIT_POLLING.FAST_UNTIL_MS) return DEPOSIT_POLLING.FAST_INTERVAL_MS;
  if (elapsedMs < DEPOSIT_POLLING.SLOW_UNTIL_MS) return DEPOSIT_POLLING.SLOW_INTERVAL_MS;
  return null;
}

/** submittedAt이 null이면 기다리는 입금이 없다. 주기가 끝난 뒤에도 탭으로 돌아오면 한 번 확인한다 */
function useDepositPolling(submittedAt: string | null, callback: () => void) {
  const callbackRef = useRef(callback);
  callbackRef.current = callback;

  useEffect(() => {
    if (!submittedAt) return undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const scheduleNext = () => {
      const interval = getNextInterval(Date.now() - new Date(submittedAt).getTime());
      if (interval === null) return;

      timer = setTimeout(() => {
        if (!document.hidden) callbackRef.current();
        scheduleNext();
      }, interval);
    };

    const handleVisibilityChange = () => {
      if (!document.hidden) callbackRef.current();
    };

    scheduleNext();
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [submittedAt]);
}

export default useDepositPolling;
