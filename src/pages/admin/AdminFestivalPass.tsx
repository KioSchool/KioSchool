import { useEffect, useState } from 'react';
import styled from '@emotion/styled';
import { useAtomValue } from 'jotai';
import { Navigate, useParams } from 'react-router-dom';
import FestivalPassPanel from '@components/admin/festival-pass/layout/FestivalPassPanel';
import AppContainer from '@components/common/container/AppContainer';
import { GA_EVENT } from '@constants/analytics';
import { FESTIVAL_PASS_CONTENT_WIDTH } from '@constants/festivalPass';
import { getAdminWorkspacePath } from '@constants/routes';
import useAdminProducts from '@hooks/admin/useAdminProducts';
import useAdminWorkspace from '@hooks/admin/useAdminWorkspace';
import { adminUserAtom, adminWorkspaceAtom } from '@jotai/admin/atoms';
import { colFlex } from '@styles/flexStyles';
import { trackEvent } from '@utils/analytics';
import { isFestivalPassOpen } from '@utils/festivalPassStatus';

const Container = styled.div`
  width: ${FESTIVAL_PASS_CONTENT_WIDTH}px;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 100px 0 80px;
`;

function AdminFestivalPass() {
  const { workspaceId } = useParams<{ workspaceId: string }>();
  const user = useAtomValue(adminUserAtom);
  const workspace = useAtomValue(adminWorkspaceAtom);
  const { fetchWorkspaceAccess } = useAdminWorkspace();
  const { fetchProducts } = useAdminProducts(workspaceId);
  const [readyWorkspaceId, setReadyWorkspaceId] = useState<string | null>(null);
  const isReady = readyWorkspaceId === workspaceId && String(workspace.id) === workspaceId;

  useEffect(() => {
    fetchWorkspaceAccess(workspaceId, workspace.id).then((hasAccess) => {
      if (!hasAccess || !workspaceId) return undefined;
      return fetchProducts()
        .catch((error) => console.error('Failed to fetch products:', error))
        .finally(() => setReadyWorkspaceId(workspaceId));
    });
  }, [workspaceId]);

  useEffect(() => {
    trackEvent(GA_EVENT.FESTIVAL_PASS_VIEW, { workspace_id: Number(workspaceId) });
  }, [workspaceId]);

  if (user.id > 0 && workspaceId && !isFestivalPassOpen(user)) return <Navigate to={getAdminWorkspacePath(workspaceId)} replace />;

  return (
    <AppContainer useFlex={colFlex({ align: 'center' })} customWidth="100%" useTitle={false}>
      <Container>{isReady && <FestivalPassPanel workspace={workspace} />}</Container>
    </AppContainer>
  );
}

export default AdminFestivalPass;
