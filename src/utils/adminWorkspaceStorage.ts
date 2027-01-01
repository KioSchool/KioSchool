import { matchPath } from 'react-router-dom';
import { createJSONStorage } from 'jotai/utils';
import { ADMIN_ROUTES } from '@constants/routes';
import { Workspace } from '@@types/index';

const localWorkspaceStorage = createJSONStorage<Workspace>();

const isWorkspaceInUrl = (workspace: Workspace) => {
  const matched = matchPath({ path: ADMIN_ROUTES.WORKSPACE, end: false }, window.location.pathname);
  return matched?.params.workspaceId === String(workspace.id);
};

// 저장소는 탭끼리 함께 쓴다. 다른 탭이 연 다른 주점 값까지 받으면 그 값으로 이 탭의 주점을 덮어쓰게 되므로 같은 주점 값만 받는다
export const adminWorkspaceStorage: typeof localWorkspaceStorage = {
  ...localWorkspaceStorage,
  subscribe: (key, callback, initialValue) =>
    localWorkspaceStorage.subscribe?.(
      key,
      (workspace) => {
        if (isWorkspaceInUrl(workspace)) callback(workspace);
      },
      initialValue,
    ),
};
