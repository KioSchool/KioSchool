import type { FestivalPhase } from './festivalPass';
import type { PaginationResponse } from './index';

export interface FestivalPassSummary {
  pendingCount: number;
  oldestRequestedAt: string | null;
  issuedTodayCount: number;
  freeIssuedTodayCount: number;
  // 지금 파는 시즌이 없으면 null이다
  season: string | null;
  soldCount: number;
  revenue: number;
}

export interface FestivalPassWorkspace {
  id: number;
  name: string;
}

export interface FestivalPosition {
  phase: FestivalPhase;
  dayNumber: number | null;
  daysUntilStart: number | null;
}

export interface PendingDeposit {
  id: number;
  season: string;
  workspace: FestivalPassWorkspace;
  ownerName: string;
  amount: number;
  depositorName: string;
  reportedDepositorName: string | null;
  requestedAt: string;
  festival: FestivalPosition | null;
}

export type PassHistoryStatus = 'ISSUED' | 'ISSUED_FREE' | 'DEPOSIT_NOT_FOUND' | 'REFUNDED' | 'REVOKED' | 'CANCELLED';

export interface PassHistoryRow {
  // 무료로 발급하면 입금 요청이 없다
  requestId: number | null;
  passId: number | null;
  season: string;
  workspace: FestivalPassWorkspace;
  ownerName: string;
  amount: number;
  depositorName: string | null;
  reportedDepositorName: string | null;
  bankDepositorName: string | null;
  requestedAt: string | null;
  status: PassHistoryStatus;
  handledAt: string;
  handledBy: string;
  reason: string | null;
}

export interface PassHistory {
  counts: Record<PassHistoryStatus, number>;
  rows: PaginationResponse<PassHistoryRow>;
}

export interface FestivalPassSeasonValues {
  code: string;
  startsOn: string;
  endsOn: string;
  onSaleFrom: string;
  price: number;
  regularPrice: number;
  refundPolicyVersion: string;
}

export interface FestivalPassSeason extends FestivalPassSeasonValues {
  id: number;
  // 산 주점이 있으면 기간을 줄이거나 판매 시작일을 미룰 수 없다
  inUse: boolean;
}

export interface RefundTarget {
  // 발급하기 전이면 입금 요청을 닫고, 발급한 뒤면 패스를 끈다
  type: 'request' | 'pass';
  id: number;
  workspaceName: string;
  senderName: string;
  amount: number;
}

export type PassAdminDialogState =
  | { type: 'issue'; deposit: PendingDeposit }
  | { type: 'deposit-not-found'; deposit: PendingDeposit }
  | { type: 'refund'; target: RefundTarget }
  | { type: 'revoke'; passId: number; workspaceName: string }
  | { type: 'cancel-request'; requestId: number; workspaceName: string }
  | { type: 'issue-free' };
