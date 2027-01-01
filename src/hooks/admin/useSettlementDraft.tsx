import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import type { Settlement, SettlementInput } from '@@types/festivalPass';
import { API_ERROR_CODES } from '@constants/errorCodes';
import { SETTLEMENT_SAVE_DELAY_MS } from '@constants/festivalPass';
import useApi from '@hooks/useApi';
import { isApiErrorCode } from '@utils/apiError';
import { toSettlementDraft } from '@utils/settlement';

type SaveStatus = 'saved' | 'saving' | 'failed';

/**
 * 쓰는 동안의 값은 화면이 갖고, 입력이 멈추면 저장한다.
 * 저장 중에 더 고치면 끝난 뒤 한 번 더 저장한다. 다른 기기에서 먼저 저장했으면 그 내용을 다시 불러온다.
 */
function useSettlementDraft(settlement: Settlement, workspaceId: number, onConflict: () => void) {
  const { adminApi } = useApi();
  const [draft, setDraft] = useState<SettlementInput>(() => toSettlementDraft(settlement));
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('saved');
  const pendingRef = useRef<SettlementInput | null>(null);
  const versionRef = useRef(settlement.version);
  const isSavingRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();
  const { startDate } = settlement;

  const save = useCallback(() => {
    clearTimeout(timerRef.current);
    const pending = pendingRef.current;
    if (!pending || isSavingRef.current) return;

    pendingRef.current = null;
    isSavingRef.current = true;
    setSaveStatus('saving');
    adminApi
      .put<Settlement>('/settlement', { ...pending, version: versionRef.current }, { params: { workspaceId, startDate }, skipGlobalLoading: true })
      .then((res) => {
        versionRef.current = res.data.version;
        isSavingRef.current = false;
        setSaveStatus('saved');
        save();
      })
      .catch((error) => {
        isSavingRef.current = false;
        if (isApiErrorCode(error, API_ERROR_CODES.SETTLEMENT_CONFLICT)) {
          pendingRef.current = null;
          toast.info('다른 기기에서 결산을 고쳐서 새로 불러왔어요.');
          onConflict();
          return;
        }
        console.error('Failed to save settlement:', error);
        pendingRef.current = pendingRef.current ?? pending;
        setSaveStatus('failed');
      });
  }, [adminApi, onConflict, startDate, workspaceId]);

  const changeDraft = (nextDraft: SettlementInput) => {
    setDraft(nextDraft);
    pendingRef.current = nextDraft;
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(save, SETTLEMENT_SAVE_DELAY_MS);
  };

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) save();
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      save();
    };
  }, [save]);

  return { draft, changeDraft, saveStatus, retrySave: save };
}

export default useSettlementDraft;
