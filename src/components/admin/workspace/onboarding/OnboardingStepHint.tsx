import { ReactNode } from 'react';
import { useAtomValue } from 'jotai';
import { Table, Workspace } from '@@types/index';
import useOnboardingProgress from '@hooks/admin/useOnboardingProgress';
import { adminTablesAtom, adminWorkspaceAtom } from '@jotai/admin/atoms';
import { isOnboardingStepCompleted, isTableLayoutCompleted } from '@utils/onboarding';
import OnboardingHintBanner from './OnboardingHintBanner';
import { ONBOARDING_HINT_COPY, ONBOARDING_MIN_TABLE_COUNT, ONBOARDING_STEP, OnboardingStep } from './onboardingData';

interface StepHintCopy {
  title: string;
  description: string;
}

const STEP_HINT_COPY: Partial<Record<OnboardingStep, StepHintCopy>> = {
  [ONBOARDING_STEP.INFO]: {
    title: '주점 기본 정보를 입력해주세요',
    description: '주점명, 대표 사진, 주점 설명을 모두 등록한 뒤 ‘편집 완료’ 버튼을 눌러주세요.',
  },
  [ONBOARDING_STEP.PAYMENT]: ONBOARDING_HINT_COPY.payment,
  [ONBOARDING_STEP.TABLES]: {
    title: '테이블 설정과 배치를 완료해주세요',
    description: '테이블을 2개 이상 추가한 뒤 테이블을 1개 이상 배치하고 저장해야 온보딩을 완료할 수 있습니다.',
  },
  [ONBOARDING_STEP.MENU]: {
    title: '상품을 1개 이상 등록해주세요',
    description: '카테고리를 정리한 뒤 상품을 1개 이상 등록하면 온보딩을 완료할 수 있습니다.',
  },
};

const TABLE_LAYOUT_HINT_COPY: StepHintCopy = {
  title: '테이블을 1개 이상 배치해주세요',
  description: '상단에서 배치 보기를 선택한 뒤 ‘배치 편집’에서 테이블을 1개 이상 배치하고 저장해주세요.',
};

function getHintCopy(step: OnboardingStep, workspace: Workspace, tables: Table[]): StepHintCopy | undefined {
  if (step !== ONBOARDING_STEP.TABLES || workspace.tableCount < ONBOARDING_MIN_TABLE_COUNT) return STEP_HINT_COPY[step];
  if (!isTableLayoutCompleted(workspace, tables)) return TABLE_LAYOUT_HINT_COPY;

  return ONBOARDING_HINT_COPY.qr;
}

interface OnboardingStepHintProps {
  step: OnboardingStep;
  width?: string;
  action?: ReactNode;
}

function OnboardingStepHint({ step, width = '100%', action }: OnboardingStepHintProps) {
  const workspace = useAtomValue(adminWorkspaceAtom);
  const tables = useAtomValue(adminTablesAtom);
  const { progress } = useOnboardingProgress();
  const copy = getHintCopy(step, workspace, tables);

  if (!copy) return null;
  if (!workspace.isOnboarding) return null;
  if (isOnboardingStepCompleted(workspace, step, progress, tables)) return null;

  return <OnboardingHintBanner title={copy.title} description={copy.description} width={width} action={action} />;
}

export default OnboardingStepHint;
