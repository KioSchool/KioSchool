import { OnboardingLocalProgress, PRACTICE_STATUS, Table, Workspace } from '@@types/index';
import {
  ONBOARDING_ACTION,
  ONBOARDING_MIN_TABLE_COUNT,
  ONBOARDING_STEP,
  ONBOARDING_STEP_CARDS,
  OnboardingStep,
  OnboardingStepDefinition,
  PRACTICE_TABLE_NUMBER,
  StepActionItem,
} from '@components/admin/workspace/onboarding/onboardingData';
import { ROUTES_PATH_KR_MAP } from '@constants/data/urlMapData';
import { ADMIN_ROUTES } from '@constants/routes';

export const ONBOARDING_STEP_DEFINITIONS: OnboardingStepDefinition[] = [
  { step: ONBOARDING_STEP.INFO, label: '기본 정보' },
  { step: ONBOARDING_STEP.PAYMENT, label: '계산 방식' },
  { step: ONBOARDING_STEP.TABLES, label: '테이블 설정' },
  { step: ONBOARDING_STEP.MENU, label: '상품 등록' },
  { step: ONBOARDING_STEP.PRACTICE, label: '운영 연습' },
  { step: ONBOARDING_STEP.COMPLETE, label: '완료' },
];

function hasWorkspaceInfoCompleted(workspace: Workspace): boolean {
  const hasWorkspaceImage = workspace.images.some((image) => Boolean(image.url));

  return Boolean(workspace.name.trim()) && Boolean(workspace.description.trim()) && hasWorkspaceImage;
}

function hasPaymentCompleted(workspace: Workspace, progress: OnboardingLocalProgress): boolean {
  return progress.paymentSaved || Boolean(workspace.workspaceSetting?.usePostpaid);
}

export function isTableLayoutCompleted(workspace: Workspace, tables?: Table[]): boolean {
  if (workspace.tableCount < ONBOARDING_MIN_TABLE_COUNT) return false;
  if (!tables) return true;

  return tables.length === workspace.tableCount && tables.some((table) => table.position != null);
}

// '나중에 하기'로 미룬 주점은 서버에선 아직 온보딩 중이라, 이 기기에서는 온보딩 안내와 오픈 준비 화면 이동을 멈춘다
export function isOnboardingActive(workspace: Workspace, progress: OnboardingLocalProgress): boolean {
  return workspace.isOnboarding && !progress.deferred;
}

export function needsQrDownload(workspace: Workspace, progress: OnboardingLocalProgress, tables: Table[]): boolean {
  return isOnboardingActive(workspace, progress) && isTableLayoutCompleted(workspace, tables) && !progress.qrDownloaded;
}

function hasPracticeCompleted(progress: OnboardingLocalProgress): boolean {
  const status = progress.practice?.status;

  return status === PRACTICE_STATUS.DONE || status === PRACTICE_STATUS.SKIPPED;
}

function getAdminWorkspaceRoute(pathTemplate: string, workspaceId: number, query?: Record<string, string>) {
  const path = pathTemplate.replace(':workspaceId', workspaceId.toString());

  if (!query) {
    return path;
  }

  return `${path}?${new URLSearchParams(query).toString()}`;
}

function navigateAction(label: string, path: string): StepActionItem {
  return { label, path, type: ONBOARDING_ACTION.NAVIGATE };
}

export function getOnboardingStepActions(workspaceId: number): Record<OnboardingStep, StepActionItem[]> {
  const practiceTablePath = getAdminWorkspaceRoute(ADMIN_ROUTES.TABLE_REALTIME, workspaceId, { tableNo: String(PRACTICE_TABLE_NUMBER) });

  return {
    [ONBOARDING_STEP.INFO]: [navigateAction(ROUTES_PATH_KR_MAP[ADMIN_ROUTES.WORKSPACE_EDIT], getAdminWorkspaceRoute(ADMIN_ROUTES.WORKSPACE_EDIT, workspaceId))],
    [ONBOARDING_STEP.PAYMENT]: [
      navigateAction(ROUTES_PATH_KR_MAP[ADMIN_ROUTES.WORKSPACE_PAYMENT_MODE], getAdminWorkspaceRoute(ADMIN_ROUTES.WORKSPACE_PAYMENT_MODE, workspaceId)),
    ],
    [ONBOARDING_STEP.TABLES]: [
      navigateAction(ROUTES_PATH_KR_MAP[ADMIN_ROUTES.TABLE_REALTIME], getAdminWorkspaceRoute(ADMIN_ROUTES.TABLE_REALTIME, workspaceId, { tableNo: '1' })),
    ],
    [ONBOARDING_STEP.MENU]: [
      navigateAction(ROUTES_PATH_KR_MAP[ADMIN_ROUTES.PRODUCTS_CATEGORIES], getAdminWorkspaceRoute(ADMIN_ROUTES.PRODUCTS_CATEGORIES, workspaceId)),
      navigateAction(ROUTES_PATH_KR_MAP[ADMIN_ROUTES.PRODUCTS], getAdminWorkspaceRoute(ADMIN_ROUTES.PRODUCTS, workspaceId)),
    ],
    [ONBOARDING_STEP.PRACTICE]: [
      { label: '연습 시작하기', path: practiceTablePath, type: ONBOARDING_ACTION.PRACTICE_START },
      { label: '연습 건너뛰기', path: practiceTablePath, type: ONBOARDING_ACTION.PRACTICE_SKIP, color: 'blue_gray' },
    ],
    [ONBOARDING_STEP.COMPLETE]: [],
  };
}

export function isOnboardingStepCompleted(workspace: Workspace, step: OnboardingStep, progress: OnboardingLocalProgress, tables?: Table[]): boolean {
  switch (step) {
    case ONBOARDING_STEP.INFO:
      return hasWorkspaceInfoCompleted(workspace);
    case ONBOARDING_STEP.PAYMENT:
      return hasPaymentCompleted(workspace, progress);
    case ONBOARDING_STEP.TABLES:
      return isTableLayoutCompleted(workspace, tables) && progress.qrDownloaded;
    case ONBOARDING_STEP.MENU:
      return workspace.products.length > 0;
    case ONBOARDING_STEP.PRACTICE:
      return hasPracticeCompleted(progress);
    case ONBOARDING_STEP.COMPLETE:
      return ONBOARDING_STEP_CARDS.every((card) => isOnboardingStepCompleted(workspace, card.step, progress, tables));
  }
}

export function getCompletedOnboardingSteps(workspace: Workspace, progress: OnboardingLocalProgress, tables?: Table[]): OnboardingStep[] {
  return ONBOARDING_STEP_CARDS.map(({ step }) => step).filter((step) => isOnboardingStepCompleted(workspace, step, progress, tables));
}

export function getInitialOnboardingStep(workspace: Workspace, progress: OnboardingLocalProgress, tables?: Table[]): OnboardingStep {
  const firstIncompleteStep = ONBOARDING_STEP_CARDS.find(({ step }) => !isOnboardingStepCompleted(workspace, step, progress, tables));

  return firstIncompleteStep?.step ?? ONBOARDING_STEP.COMPLETE;
}

export function isWorkspaceOnboardingCompleted(workspace: Workspace, progress: OnboardingLocalProgress, tables?: Table[]): boolean {
  return getInitialOnboardingStep(workspace, progress, tables) === ONBOARDING_STEP.COMPLETE;
}
