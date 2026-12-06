import styled from '@emotion/styled';
import { match } from 'ts-pattern';
import { OnboardingLocalProgress, Table, Workspace } from '@@types/index';
import OnboardingHeader from '@components/onboarding/OnboardingHeader';
import { OnboardingColor } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import { getInitialOnboardingStep } from '@utils/onboarding';
import OnboardingDoneCard from './OnboardingDoneCard';
import OnboardingProgress from './OnboardingProgress';
import OnboardingStepList from './OnboardingStepList';
import { ONBOARDING_HEADER_COPY } from './onboardingData';

const Container = styled.div`
  width: 100%;
  max-width: 880px;
  padding: 12px 0 72px;
  box-sizing: border-box;
  gap: 22px;
  ${colFlex({ align: 'center' })}
`;

const LaterButton = styled.button`
  flex-shrink: 0;
  border: none;
  background: none;
  padding: 4px 8px;
  font-size: 13px;
  color: ${OnboardingColor.EYEBROW_TEXT};
  cursor: pointer;
  text-decoration: underline;
`;

interface AdminWorkspaceOnboardingProps {
  workspace: Workspace;
  tables: Table[];
  progress: OnboardingLocalProgress;
  isDone: boolean;
  onDeferOnboarding: () => void;
  onMoveDashboard: () => void;
}

function AdminWorkspaceOnboarding({ workspace, tables, progress, isDone, onDeferOnboarding, onMoveDashboard }: AdminWorkspaceOnboardingProps) {
  const currentStep = getInitialOnboardingStep(workspace, progress, tables);
  const headerCopy = match(isDone)
    .with(true, () => ONBOARDING_HEADER_COPY.done)
    .otherwise(() => ONBOARDING_HEADER_COPY.progress);

  return (
    <Container>
      <OnboardingHeader
        title={headerCopy.title}
        description={headerCopy.description}
        action={
          !isDone && (
            <LaterButton type="button" onClick={onDeferOnboarding}>
              나중에 하기
            </LaterButton>
          )
        }
      />
      <OnboardingProgress workspace={workspace} tables={tables} progress={progress} currentStep={currentStep} />
      {isDone && <OnboardingDoneCard workspace={workspace} progress={progress} onMoveDashboard={onMoveDashboard} />}
      <OnboardingStepList workspace={workspace} tables={tables} progress={progress} currentStep={currentStep} />
    </Container>
  );
}

export default AdminWorkspaceOnboarding;
