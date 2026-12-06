import styled from '@emotion/styled';
import { OnboardingLocalProgress, Table, Workspace } from '@@types/index';
import NewCommonButton from '@components/common/button/NewCommonButton';
import { Color, OnboardingColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { getCompletedOnboardingSteps, getInitialOnboardingStep } from '@utils/onboarding';
import { ONBOARDING_STEP_CARDS } from './onboardingData';

const DASHBOARD_ROW_WIDTH_PX = 1140;

const Banner = styled.div`
  width: 100%;
  max-width: ${DASHBOARD_ROW_WIDTH_PX}px;
  padding: 16px 20px;
  margin-bottom: 24px;
  border: 1px solid ${OnboardingColor.STEP_ACTIVE_BORDER};
  background: ${OnboardingColor.STEP_PENDING_BG};
  border-radius: 10px;
  gap: 16px;
  box-sizing: border-box;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const TextColumn = styled.div`
  flex: 1;
  min-width: 0;
  gap: 6px;
  ${colFlex({ align: 'flex-start' })}
`;

const Title = styled.span`
  font-size: 14px;
  font-weight: 700;
  color: ${OnboardingColor.TITLE_TEXT};
`;

const Description = styled.span`
  font-size: 13px;
  color: ${OnboardingColor.BODY_TEXT};
`;

const ProgressTrack = styled.div`
  width: 240px;
  height: 6px;
  border-radius: 3px;
  background: ${OnboardingColor.STEP_ACTIVE_BORDER};
  overflow: hidden;
`;

const ProgressFill = styled.div<{ ratio: number }>`
  width: ${({ ratio }) => ratio * 100}%;
  height: 100%;
  background: ${Color.KIO_ORANGE};
`;

interface OnboardingResumeBarProps {
  workspace: Workspace;
  tables: Table[];
  progress: OnboardingLocalProgress;
  onResume: () => void;
}

function OnboardingResumeBar({ workspace, tables, progress, onResume }: OnboardingResumeBarProps) {
  const total = ONBOARDING_STEP_CARDS.length;
  const doneCount = getCompletedOnboardingSteps(workspace, progress, tables).length;
  const currentStep = getInitialOnboardingStep(workspace, progress, tables);
  const nextTitle = ONBOARDING_STEP_CARDS.find((item) => item.step === currentStep)?.title ?? '';

  return (
    <Banner>
      <TextColumn>
        <Title>{`개점 준비 ${total}단계 중 ${doneCount}단계를 마쳤습니다`}</Title>
        <ProgressTrack>
          <ProgressFill ratio={doneCount / total} />
        </ProgressTrack>
        <Description>{`다음 단계는 ‘${nextTitle}’입니다. ‘이어서 하기’ 버튼을 누르면 개점 준비 화면으로 돌아갑니다.`}</Description>
      </TextColumn>
      <NewCommonButton type="button" size="xs" onClick={onResume}>
        이어서 하기
      </NewCommonButton>
    </Banner>
  );
}

export default OnboardingResumeBar;
