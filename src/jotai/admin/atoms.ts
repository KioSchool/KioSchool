import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';
import { defaultBanksValue, defaultDashboardValue, defaultUserValue, defaultWorkspaceValue } from '@@types/defaultValues';
import { Bank, DashboardResponse, OnboardingLocalProgress, Order, Product, ProductCategory, Table, User, Workspace } from '@@types/index';

export const adminTablesAtom = atom<Table[]>([]);
export const adminOrdersAtom = atom<Order[]>([]);
export const adminWorkspacesAtom = atom<Workspace[]>([]);
export const adminProductsAtom = atom<Product[]>([]);
export const adminCategoriesAtom = atom<ProductCategory[]>([]);
export const adminBanksAtom = atom<Bank[]>(defaultBanksValue);

export const adminDashboardAtom = atom<DashboardResponse>(defaultDashboardValue);
export const adminWorkspaceAtom = atomWithStorage<Workspace>('adminWorkspace', defaultWorkspaceValue, undefined, {
  getOnInit: true,
});

export const TABLE_VIEW = {
  LAYOUT: 'LAYOUT',
  LIST: 'LIST',
} as const;

export type TableView = typeof TABLE_VIEW[keyof typeof TABLE_VIEW];

export const adminTableViewModeAtom = atomWithStorage<TableView>('adminTableViewMode', TABLE_VIEW.LIST, undefined, {
  getOnInit: true,
});

export const adminUserAtom = atom<User>(defaultUserValue);

// 키는 주점 id. 계산 방식 저장·QR 다운로드·개점 연습처럼 서버가 모르는 온보딩 진행을 들고 있다.
export const adminOnboardingProgressAtom = atomWithStorage<Record<string, OnboardingLocalProgress>>('adminOnboardingProgress', {}, undefined, {
  getOnInit: true,
});

// 연습을 끝내는 중에는 폴링으로 받은 테이블 상태로 진행을 다시 판정하지 않는다(같은 끝내기가 두 번 돈다).
export const adminPracticeBusyAtom = atom(false);

interface AcquisitionSurveyState {
  userId: number;
  isAnswered: boolean;
}

// userId를 함께 들고 있어야 같은 탭에서 계정을 바꿨을 때 앞 사람의 응답 여부가 남지 않는다.
// null은 '아직 확인 전'이다.
export const adminAcquisitionSurveyAtom = atom<AcquisitionSurveyState | null>(null);
