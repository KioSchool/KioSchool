import { useEffect, useState } from 'react';
import { Outlet, useParams } from 'react-router-dom';
import styled from '@emotion/styled';
import { useAtomValue } from 'jotai';
import AppContainer from '@components/common/container/AppContainer';
import useAdminWorkspace from '@hooks/admin/useAdminWorkspace';
import { adminLoadedWorkspaceAtom, adminUserAtom, adminWorkspaceAtom } from '@jotai/admin/atoms';
import { Color } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';

const LoadFailedMessage = styled.div`
  min-height: 320px;
  color: ${Color.GREY};
  font-size: 18px;
  ${colFlex({ justify: 'center', align: 'center' })}
`;

// 대시보드는 들어올 때마다 직접 불러오므로 이 관문으로 감싸지 않는다
function AdminWorkspaceGate() {
  const { workspaceId } = useParams<{ workspaceId: string }>();
  const { fetchWorkspaceAccess } = useAdminWorkspace();
  const user = useAtomValue(adminUserAtom);
  const workspace = useAtomValue(adminWorkspaceAtom);
  const loadedWorkspace = useAtomValue(adminLoadedWorkspaceAtom);
  const [hasLoadFailed, setHasLoadFailed] = useState(false);
  const isLoaded = loadedWorkspace?.userId === user.id && String(loadedWorkspace.workspaceId) === workspaceId;

  useEffect(() => {
    if (isLoaded) return;

    setHasLoadFailed(false);
    fetchWorkspaceAccess(workspaceId, workspace.id).then((isAccessible) => setHasLoadFailed(!isAccessible));
  }, [workspaceId, isLoaded]);

  // 영업 중 새로고침에서 이 조회만 실패해도 주문·테이블 화면은 열려야 하므로, 저장된 값이 같은 주점이면 그 값으로 연다
  const hasStoredWorkspace = String(workspace.id) === workspaceId;

  if (isLoaded || (hasLoadFailed && hasStoredWorkspace)) return <Outlet />;
  if (!hasLoadFailed) return null;

  return (
    <AppContainer useFlex={colFlex({ justify: 'center', align: 'center' })} useTitle={false}>
      <LoadFailedMessage>주점 정보를 불러오지 못했습니다. 새로고침해 주세요.</LoadFailedMessage>
    </AppContainer>
  );
}

export default AdminWorkspaceGate;
