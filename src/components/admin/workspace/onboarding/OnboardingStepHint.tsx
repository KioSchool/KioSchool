import { ReactNode } from 'react';
import { useAtomValue } from 'jotai';
import { Table, Workspace } from '@@types/index';
import useOnboardingProgress from '@hooks/admin/useOnboardingProgress';
import { adminTablesAtom, adminWorkspaceAtom } from '@jotai/admin/atoms';
import { isOnboardingActive, isOnboardingStepCompleted, isTableLayoutCompleted } from '@utils/onboarding';
import OnboardingHintBanner from './OnboardingHintBanner';
import { ONBOARDING_HINT_COPY, ONBOARDING_MIN_TABLE_COUNT, ONBOARDING_STEP, OnboardingStep } from './onboardingData';

interface StepHintCopy {
  title: string;
  description: string;
}

const STEP_HINT_COPY: Partial<Record<OnboardingStep, StepHintCopy>> = {
  [ONBOARDING_STEP.INFO]: {
    title: '주점 기본 정보를 입력해 주세요',
    description: '주점명, 대표 사진, 주점 설명을 입력하고 ‘편집 완료’ 버튼을 누르면 기본 정보 단계가 완료되고 오픈 준비 화면으로 돌아갑니다.',
  },
  [ONBOARDING_STEP.PAYMENT]: ONBOARDING_HINT_COPY.payment,
  [ONBOARDING_STEP.TABLES]: {
    title: '테이블을 2개 이상 만들어 주세요',
    description: '‘테이블 설정’ 버튼을 누른 뒤 테이블 개수를 2개 이상으로 정하고 ‘적용’ 버튼을 눌러 주세요.',
  },
  [ONBOARDING_STEP.MENU]: {
    title: '상품을 1개 이상 등록해 주세요',
    description: '‘상품 관리’ 페이지에서 ‘상품 추가’ 버튼을 눌러 상품을 등록하면 상품 등록 단계가 완료되고 오픈 준비 화면으로 돌아갑니다.',
  },
};

const TABLE_LAYOUT_HINT_COPY: StepHintCopy = {
  title: '테이블을 1개 이상 배치해 주세요',
  description: '오른쪽 위 ‘배치 보기’ 아이콘을 누른 뒤 ‘배치 편집’ 버튼을 눌러 테이블을 실제 자리에 놓고 ‘저장’ 버튼을 눌러 주세요.',
};

// 편집 중에는 '배치 보기'·'테이블 설정' 버튼이 없다. 안내를 숨기면 편집에 들어갈 때 표가 위로 밀려 문구만 바꾼다
const LAYOUT_EDITING_HINT_COPY = {
  tableCount: {
    title: '테이블을 2개 이상 만들어 주세요',
    description: '배치 편집에서 나간 뒤 ‘테이블 설정’ 버튼을 눌러 테이블 개수를 2개 이상으로 정해 주세요.',
  },
  layout: {
    title: TABLE_LAYOUT_HINT_COPY.title,
    description: '빈 칸을 눌러 테이블을 실제 자리에 놓고 ‘저장’ 버튼을 눌러 주세요.',
  },
  qr: {
    title: ONBOARDING_HINT_COPY.qr.title,
    description: '배치 편집에서 나간 뒤 ‘테이블 설정’ 버튼을 누르고 ‘전체 QR’의 ‘다운로드’ 버튼을 눌러 주세요.',
  },
};

function getLayoutEditingHintCopy(workspace: Workspace, tables: Table[]): StepHintCopy {
  if (workspace.tableCount < ONBOARDING_MIN_TABLE_COUNT) return LAYOUT_EDITING_HINT_COPY.tableCount;
  if (!isTableLayoutCompleted(workspace, tables)) return LAYOUT_EDITING_HINT_COPY.layout;

  return LAYOUT_EDITING_HINT_COPY.qr;
}

function getHintCopy(step: OnboardingStep, workspace: Workspace, tables: Table[]): StepHintCopy | undefined {
  if (step !== ONBOARDING_STEP.TABLES || workspace.tableCount < ONBOARDING_MIN_TABLE_COUNT) return STEP_HINT_COPY[step];
  if (!isTableLayoutCompleted(workspace, tables)) return TABLE_LAYOUT_HINT_COPY;

  return ONBOARDING_HINT_COPY.qr;
}

interface OnboardingStepHintProps {
  step: OnboardingStep;
  width?: string;
  action?: ReactNode;
  isLayoutEditing?: boolean;
}

function OnboardingStepHint({ step, width = '100%', action, isLayoutEditing = false }: OnboardingStepHintProps) {
  const workspace = useAtomValue(adminWorkspaceAtom);
  const tables = useAtomValue(adminTablesAtom);
  const { progress } = useOnboardingProgress();
  const copy = isLayoutEditing ? getLayoutEditingHintCopy(workspace, tables) : getHintCopy(step, workspace, tables);

  if (!copy) return null;
  if (!isOnboardingActive(workspace, progress)) return null;
  if (isOnboardingStepCompleted(workspace, step, progress, tables)) return null;

  return <OnboardingHintBanner title={copy.title} description={copy.description} width={width} action={action} />;
}

export default OnboardingStepHint;
