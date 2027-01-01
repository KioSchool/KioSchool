import { useAtomValue } from 'jotai';
import type { Festival, MenuPriceComparison } from '@@types/festivalPass';
import { API_ERROR_CODES } from '@constants/errorCodes';
import useFestivalPassFetch from '@hooks/admin/useFestivalPassFetch';
import { adminUserAtom, adminWorkspaceAtom } from '@jotai/admin/atoms';
import { isWorkspaceOwner } from '@utils/festivalPass';
import { isFestivalPassActive } from '@utils/festivalPassStatus';

type FestivalPassAccess = 'loading' | 'locked' | 'unlocked' | 'error';

const toAccess = (isUnlocked: boolean): FestivalPassAccess => (isUnlocked ? 'unlocked' : 'locked');

/**
 * 축제가 있으면 서버가 축제마다 준 unlocked를 그대로 쓴다. 축제가 없으면 null, 아직 불러오는 중이면 undefined다.
 * 패스는 주점을 만든 계정의 것이고 사용자 응답에는 내 패스만 있어서, 축제가 없을 때
 * 함께 운영하는 계정은 유료 API를 한 번 불러 주인이 샀는지 확인한다.
 */
function useFestivalPassAccess(festival: Festival | null | undefined): { access: FestivalPassAccess; isOwner: boolean } {
  const user = useAtomValue(adminUserAtom);
  const workspace = useAtomValue(adminWorkspaceAtom);
  const isOwner = isWorkspaceOwner(user, workspace);

  const needsProbe = festival === null && !isOwner;
  const probe = useFestivalPassFetch<MenuPriceComparison>(needsProbe ? '/benchmarks/menu-prices' : null, { workspaceId: workspace.id });

  if (festival === undefined) return { access: 'loading', isOwner };
  if (festival) return { access: toAccess(festival.unlocked), isOwner };
  if (isOwner) return { access: toAccess(isFestivalPassActive(user)), isOwner };

  if (probe.isLoading) return { access: 'loading', isOwner };
  if (probe.errorCode === API_ERROR_CODES.FESTIVAL_PASS_REQUIRED) return { access: 'locked', isOwner };
  return { access: probe.hasError ? 'error' : 'unlocked', isOwner };
}

export default useFestivalPassAccess;
