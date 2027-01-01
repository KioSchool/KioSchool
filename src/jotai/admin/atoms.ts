import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';
import { defaultBanksValue, defaultDashboardValue, defaultUserValue, defaultWorkspaceValue } from '@@types/defaultValues';
import { AdminProduct, Bank, DashboardResponse, Order, ProductCategory, Table, User, Workspace } from '@@types/index';
import { adminWorkspaceStorage } from '@utils/adminWorkspaceStorage';

export const adminTablesAtom = atom<Table[]>([]);
export const adminOrdersAtom = atom<Order[]>([]);
export const adminWorkspacesAtom = atom<Workspace[]>([]);
export const adminProductsAtom = atom<AdminProduct[]>([]);
export const adminCategoriesAtom = atom<ProductCategory[]>([]);
export const adminBanksAtom = atom<Bank[]>(defaultBanksValue);

export const adminDashboardAtom = atom<DashboardResponse>(defaultDashboardValue);
export const adminWorkspaceAtom = atomWithStorage<Workspace>('adminWorkspace', defaultWorkspaceValue, adminWorkspaceStorage, {
  getOnInit: true,
});

interface LoadedWorkspace {
  userId: number;
  workspaceId: number;
}

// 예전에 저장된 값과 구분하려고 이 탭에서 서버에 물어 받은 주점을 따로 든다. userId가 없으면 계정을 바꿔도 앞 사람 주점을 접근 확인 없이 연다
export const adminLoadedWorkspaceAtom = atom<LoadedWorkspace | null>(null);

export const TABLE_VIEW = {
  LAYOUT: 'LAYOUT',
  LIST: 'LIST',
} as const;

export type TableView = typeof TABLE_VIEW[keyof typeof TABLE_VIEW];

export const adminTableViewModeAtom = atomWithStorage<TableView>('adminTableViewMode', TABLE_VIEW.LIST, undefined, {
  getOnInit: true,
});

export const adminUserAtom = atom<User>(defaultUserValue);

interface AcquisitionSurveyState {
  userId: number;
  isAnswered: boolean;
}

// userId를 함께 들고 있어야 같은 탭에서 계정을 바꿨을 때 앞 사람의 응답 여부가 남지 않는다.
// null은 '아직 확인 전'이다.
export const adminAcquisitionSurveyAtom = atom<AcquisitionSurveyState | null>(null);
