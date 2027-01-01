import { useCallback } from 'react';
import type {
  FestivalPassSeason,
  FestivalPassSeasonValues,
  FestivalPassSummary,
  PassHistory,
  PassHistoryStatus,
  PendingDeposit,
} from '@@types/festivalPassAdmin';
import useApi from '@hooks/useApi';

const BASE_PATH = '/festival-pass';

interface FetchHistoryParams {
  status?: PassHistoryStatus;
  keyword?: string;
  page: number;
  size: number;
}

/** 실패를 부르는 화면에서 알려야 해서 에러를 삼키지 않는다 */
function useSuperAdminFestivalPass() {
  const { superAdminApi } = useApi();

  const fetchSummary = useCallback(() => superAdminApi.get<FestivalPassSummary>(`${BASE_PATH}/summary`).then((res) => res.data), [superAdminApi]);

  const fetchDeposits = useCallback(() => superAdminApi.get<PendingDeposit[]>(`${BASE_PATH}/requests`).then((res) => res.data), [superAdminApi]);

  const fetchHistory = useCallback(
    (params: FetchHistoryParams) => superAdminApi.get<PassHistory>(`${BASE_PATH}/history`, { params }).then((res) => res.data),
    [superAdminApi],
  );

  const fetchSeasons = useCallback(() => superAdminApi.get<FestivalPassSeason[]>(`${BASE_PATH}/seasons`).then((res) => res.data), [superAdminApi]);

  const issue = (requestId: number, bankDepositorName: string) => superAdminApi.post(`${BASE_PATH}/requests/${requestId}/issue`, { bankDepositorName });

  const markDepositNotFound = (requestId: number) => superAdminApi.post(`${BASE_PATH}/requests/${requestId}/deposit-not-found`);

  const reopenRequest = (requestId: number) => superAdminApi.post(`${BASE_PATH}/requests/${requestId}/reopen`);

  const cancelRequest = (requestId: number) => superAdminApi.post(`${BASE_PATH}/requests/${requestId}/cancel`);

  const refundRequest = (requestId: number, reason: string) => superAdminApi.post(`${BASE_PATH}/requests/${requestId}/refund`, { reason });

  const issueFree = (workspaceId: number, reason: string) => superAdminApi.post(`${BASE_PATH}/passes`, { workspaceId, reason });

  const revokePass = (passId: number, reason: string) => superAdminApi.post(`${BASE_PATH}/passes/${passId}/revoke`, { reason });

  const refundPass = (passId: number, reason: string) => superAdminApi.post(`${BASE_PATH}/passes/${passId}/refund`, { reason });

  const createSeason = (values: FestivalPassSeasonValues) => superAdminApi.post(`${BASE_PATH}/seasons`, values);

  const updateSeason = (seasonId: number, values: FestivalPassSeasonValues) => superAdminApi.put(`${BASE_PATH}/seasons/${seasonId}`, values);

  return {
    fetchSummary,
    fetchDeposits,
    fetchHistory,
    fetchSeasons,
    issue,
    markDepositNotFound,
    reopenRequest,
    cancelRequest,
    refundRequest,
    issueFree,
    revokePass,
    refundPass,
    createSeason,
    updateSeason,
  };
}

export default useSuperAdminFestivalPass;
