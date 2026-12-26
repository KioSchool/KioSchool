import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from '@emotion/styled';
import { match } from 'ts-pattern';
import { OnboardingLocalProgress, Table, Workspace } from '@@types/index';
import useOnboardingPractice from '@hooks/admin/useOnboardingPractice';
import { colFlex } from '@styles/flexStyles';
import { getOnboardingStepActions, isOnboardingStepCompleted } from '@utils/onboarding';
import OnboardingStepCard from './step-list/OnboardingStepCard';
import OnboardingPracticeChecklist from './OnboardingPracticeChecklist';
import { ONBOARDING_ACTION, ONBOARDING_STEP, ONBOARDING_STEP_CARDS, OnboardingStep, StepActionItem } from './onboardingData';

const PRACTICE_RESUME_LABEL = '연습 이어서 하기';

function getCardActions(actions: StepActionItem[], isPracticeRunning: boolean): StepActionItem[] {
  if (!isPracticeRunning) return actions;

  return actions.map((action) => {
    if (action.type !== ONBOARDING_ACTION.PRACTICE_START) return action;

    return { ...action, label: PRACTICE_RESUME_LABEL };
  });
}

const Container = styled.div`
  width: 100%;
  gap: 10px;
  ${colFlex({ align: 'stretch' })}
`;

interface OnboardingStepListProps {
  workspace: Workspace;
  tables: Table[];
  progress: OnboardingLocalProgress;
  currentStep: OnboardingStep;
}

function OnboardingStepList({ workspace, tables, progress, currentStep }: OnboardingStepListProps) {
  const navigate = useNavigate();
  const { practiceStep, practiceSteps, handleStartPractice, handleSkipPractice } = useOnboardingPractice(String(workspace.id));
  const [isSkippingPractice, setIsSkippingPractice] = useState(false);
  const practiceDoneCount = Math.max(practiceStep - 1, 0);

  const stepActionsMap = getOnboardingStepActions(workspace.id);

  const skipPractice = async () => {
    setIsSkippingPractice(true);
    await handleSkipPractice();
    setIsSkippingPractice(false);
  };

  const handleActionClick = (action: StepActionItem) => {
    match(action.type)
      .with(ONBOARDING_ACTION.PRACTICE_START, () => handleStartPractice(action.path))
      .with(ONBOARDING_ACTION.PRACTICE_SKIP, () => skipPractice())
      .otherwise(() => navigate(action.path));
  };

  return (
    <Container>
      {ONBOARDING_STEP_CARDS.map((item) => {
        const completed = isOnboardingStepCompleted(workspace, item.step, progress, tables);
        const active = item.step === currentStep;

        return (
          <OnboardingStepCard
            key={item.step}
            item={item}
            actions={getCardActions(stepActionsMap[item.step], practiceStep > 0)}
            active={active}
            completed={completed}
            isSkippingPractice={isSkippingPractice}
            onActionClick={handleActionClick}
          >
            {item.step === ONBOARDING_STEP.PRACTICE && <OnboardingPracticeChecklist steps={practiceSteps} doneCount={practiceDoneCount} />}
          </OnboardingStepCard>
        );
      })}
    </Container>
  );
}

export default OnboardingStepList;
