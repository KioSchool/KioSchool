import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import styled from '@emotion/styled';
import { useAtomValue, useSetAtom } from 'jotai';
import { match } from 'ts-pattern';
import useAdminWorkspace from '@hooks/admin/useAdminWorkspace';
import useOnboardingProgress from '@hooks/admin/useOnboardingProgress';
import AppContainer from '@components/common/container/AppContainer';
import { colFlex, rowFlex } from '@styles/flexStyles';
import PreviewContainer from '@components/common/container/PreviewContainer';
import AppFaqButton from '@components/common/button/AppFaqButton';
import AppPopup from '@components/common/popup/AppPopup';
import { popupDatas } from '@constants/data/popupData';
import { adminTablesAtom, adminWorkspaceAtom } from '@jotai/admin/atoms';
import { sideNavIsOpenAtom } from '@jotai/atoms';
import AdminDashboard from '@components/admin/workspace/dashboard/AdminDashboard';
import AdminWorkspaceOnboarding from '@components/admin/workspace/onboarding/AdminWorkspaceOnboarding';
import OnboardingResumeBar from '@components/admin/workspace/onboarding/OnboardingResumeBar';
import { getCompletedOnboardingSteps, getInitialOnboardingStep, isWorkspaceOnboardingCompleted } from '@utils/onboarding';
import { trackEvent } from '@utils/analytics';
import { GA_EVENT } from '@constants/analytics';

const ONBOARDING_PAGE_LABEL = '개점 준비';

const ContentContainer = styled.div`
  width: 100%;
  gap: 40px;
  ${rowFlex({ justify: 'center', align: 'start' })}
`;

const LoadingContainer = styled.div`
  width: 100%;
  min-height: 320px;
  color: #5d6368;
  font-size: 18px;
  ${colFlex({ justify: 'center', align: 'center' })}
`;

function AdminWorkspace() {
  const { workspaceId } = useParams<{ workspaceId: string }>();
  const { updateWorkspaceOnboarding, fetchWorkspaceAccess, fetchWorkspaceTables } = useAdminWorkspace();
  const workspace = useAtomValue(adminWorkspaceAtom);
  const tables = useAtomValue(adminTablesAtom);
  const setAdminTables = useSetAtom(adminTablesAtom);
  const setSideNavIsOpen = useSetAtom(sideNavIsOpenAtom);
  const { progress, deferOnboarding, resumeOnboarding, markStepsReported } = useOnboardingProgress();
  const [isWorkspaceLoading, setIsWorkspaceLoading] = useState(true);
  const [hasWorkspaceAccess, setHasWorkspaceAccess] = useState(false);
  const [isDoneSummaryVisible, setIsDoneSummaryVisible] = useState(false);
  const isAutoCompletingOnboardingRef = useRef(false);

  const handleLoadWorkspace = () => {
    setIsWorkspaceLoading(true);
    setHasWorkspaceAccess(false);
    setAdminTables([]);

    return fetchWorkspaceAccess(workspaceId, workspace.id)
      .then((isAccessibleWorkspace) => {
        setHasWorkspaceAccess(isAccessibleWorkspace);
        if (!isAccessibleWorkspace) return false;

        return fetchWorkspaceTables(workspaceId).then(() => true);
      })
      .finally(() => {
        setIsWorkspaceLoading(false);
      });
  };

  useEffect(() => {
    handleLoadWorkspace().catch(() => undefined);
  }, [workspaceId]);

  // 다른 탭·창에서 설정하고 돌아오면 완료 표시가 바로 바뀌도록 조용히 다시 불러온다
  useEffect(() => {
    if (!workspace.isOnboarding) return undefined;

    const handleFocus = () => {
      fetchWorkspaceAccess(workspaceId, workspace.id)
        .then((isAccessibleWorkspace) => {
          if (isAccessibleWorkspace) fetchWorkspaceTables(workspaceId, { skipGlobalLoading: true }).catch(() => undefined);
        })
        .catch(() => undefined);
    };

    window.addEventListener('focus', handleFocus);

    return () => window.removeEventListener('focus', handleFocus);
  }, [workspaceId, workspace.id, workspace.isOnboarding]);

  const isWorkspaceReady = hasWorkspaceAccess && !isWorkspaceLoading && workspace.id !== 0;
  const isOnboardingCompleted = isWorkspaceOnboardingCompleted(workspace, progress, tables);
  const currentStep = getInitialOnboardingStep(workspace, progress, tables);

  useEffect(() => {
    if (!isWorkspaceReady || !workspace.isOnboarding || !isOnboardingCompleted || isAutoCompletingOnboardingRef.current) {
      return;
    }

    isAutoCompletingOnboardingRef.current = true;
    setIsDoneSummaryVisible(true);

    updateWorkspaceOnboarding(workspace.id, false)
      .then(() => {
        trackEvent(GA_EVENT.ONBOARDING_COMPLETED, { workspace_id: workspace.id, completion_method: 'auto' });
      })
      .finally(() => {
        isAutoCompletingOnboardingRef.current = false;
      });
  }, [isWorkspaceReady, isOnboardingCompleted, updateWorkspaceOnboarding, workspace.id, workspace.isOnboarding]);

  useEffect(() => {
    if (!isWorkspaceReady || !workspace.isOnboarding) return;

    const newlyCompletedSteps = getCompletedOnboardingSteps(workspace, progress, tables).filter((step) => !progress.reportedSteps.includes(step));
    if (newlyCompletedSteps.length === 0) return;

    newlyCompletedSteps.forEach((step) => trackEvent(GA_EVENT.ONBOARDING_STEP_COMPLETED, { workspace_id: workspace.id, step }));
    markStepsReported(newlyCompletedSteps);
  }, [isWorkspaceReady, workspace, tables, progress]);

  const handleDeferOnboarding = () => {
    trackEvent(GA_EVENT.ONBOARDING_DEFERRED, { workspace_id: workspace.id, step: currentStep });
    deferOnboarding();
  };

  const handleResumeOnboarding = () => {
    trackEvent(GA_EVENT.ONBOARDING_RESUMED, { workspace_id: workspace.id, step: currentStep });
    resumeOnboarding();
  };

  const isOnboardingInProgress = isWorkspaceReady && workspace.isOnboarding && !isOnboardingCompleted;
  const isOnboardingVisible = (isOnboardingInProgress && !progress.deferred) || (isWorkspaceReady && isDoneSummaryVisible);
  const isResumeBarVisible = isOnboardingInProgress && progress.deferred;
  const pageLabel = match(isOnboardingVisible)
    .with(true, () => ONBOARDING_PAGE_LABEL)
    .otherwise(() => undefined);

  useEffect(() => {
    if (isWorkspaceLoading || !hasWorkspaceAccess) return;

    setSideNavIsOpen(!isOnboardingVisible);
  }, [isOnboardingVisible, isWorkspaceLoading, hasWorkspaceAccess, setSideNavIsOpen]);

  const pageContent = match({ isWorkspaceLoading, hasWorkspaceAccess, isOnboardingVisible })
    .with({ isWorkspaceLoading: true }, () => <LoadingContainer>워크스페이스 정보를 불러오는 중입니다.</LoadingContainer>)
    .with({ hasWorkspaceAccess: false }, () => <LoadingContainer>워크스페이스 접근 권한을 확인하는 중입니다.</LoadingContainer>)
    .with({ isOnboardingVisible: true }, () => (
      <AdminWorkspaceOnboarding
        workspace={workspace}
        tables={tables}
        progress={progress}
        isDone={isDoneSummaryVisible}
        onDeferOnboarding={handleDeferOnboarding}
        onMoveDashboard={() => setIsDoneSummaryVisible(false)}
      />
    ))
    .otherwise(() => (
      <>
        {isResumeBarVisible && <OnboardingResumeBar workspace={workspace} tables={tables} progress={progress} onResume={handleResumeOnboarding} />}
        <ContentContainer>
          <AdminDashboard />
          <PreviewContainer width={300} height={640} />
        </ContentContainer>
        <AppPopup popupDatas={popupDatas} />
        <AppFaqButton />
      </>
    ));

  return (
    <AppContainer useFlex={colFlex({ justify: 'center', align: 'center' })} label={pageLabel}>
      {pageContent}
    </AppContainer>
  );
}

export default AdminWorkspace;
