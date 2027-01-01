import { useSetAtom } from 'jotai';
import type { FestivalPass } from '@@types/festivalPass';
import type { User } from '@@types/index';
import type { FestivalPassLocation } from '@constants/analytics';
import useApi from '@hooks/useApi';
import { adminUserAtom } from '@jotai/admin/atoms';

function useFestivalPassRequest(workspaceId: number) {
  const { adminApi } = useApi();
  const setAdminUser = useSetAtom(adminUserAtom);

  const setFestivalPass = (festivalPass: FestivalPass) => setAdminUser((prev) => ({ ...prev, festivalPass }));

  const refreshFestivalPass = () =>
    adminApi
      .get<User>('/user', { skipGlobalLoading: true })
      .then((res) => setAdminUser(res.data))
      .catch((error) => console.error('Failed to refresh festival pass:', error));

  const submitDeposit = (location: FestivalPassLocation) =>
    adminApi
      .post<FestivalPass>('/festival-pass/requests', { workspaceId, source: location, refundPolicyAgreed: true })
      .then((res) => setFestivalPass(res.data));

  const reportDepositorName = (requestId: number, reportedDepositorName: string) =>
    adminApi.patch<FestivalPass>(`/festival-pass/requests/${requestId}`, { workspaceId, reportedDepositorName }).then((res) => setFestivalPass(res.data));

  return { refreshFestivalPass, submitDeposit, reportDepositorName };
}

export default useFestivalPassRequest;
