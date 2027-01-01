export type FestivalPassStatus = 'NOT_ON_SALE' | 'NONE' | 'REQUESTED' | 'DEPOSIT_NOT_FOUND' | 'ACTIVE';

export interface FestivalPassRequest {
  id: number;
  workspaceId: number;
  amount: number;
  depositorName: string;
  reportedDepositorName: string | null;
  requestedAt: string;
  lastSubmittedAt: string;
  overdue: boolean;
}

// season, price, regularPrice, expiresOn은 지금 파는 시즌이 없으면 null이다
export interface FestivalPass {
  season: string | null;
  status: FestivalPassStatus;
  price: number | null;
  regularPrice: number | null;
  expiresOn: string | null;
  issuedAt: string | null;
  issuedSeasons: string[];
  request: FestivalPassRequest | null;
}

export interface FestivalPassPaymentInfo {
  amount: number;
  depositorName: string;
}

export type FestivalPhase = 'UPCOMING' | 'ONGOING' | 'ENDED';

export interface FestivalDay {
  date: string;
  orderCount: number;
  closed: boolean;
}

export interface Festival {
  startDate: string;
  endDate: string;
  source: 'PLANNED' | 'RECORDED';
  phase: FestivalPhase;
  days: FestivalDay[];
  // 이 축제의 유료 화면이 열려 있는지. 함께 운영하는 계정에도 주점 주인의 패스로 계산해 준다
  unlocked: boolean;
}

export interface OperatingDay {
  date: string;
  planned: boolean;
  totalOrders: number | null;
  totalRevenue: number | null;
}

export type AnalysisUnavailableReason =
  | 'NO_ORDERS'
  | 'NOT_ENOUGH_RECORDS'
  | 'NOT_ENOUGH_PEERS'
  | 'NO_SAME_MENU'
  | 'SESSION_END_NOT_RECORDED'
  | 'DAY_NOT_CLOSED';

export type BenchmarkGroupType = 'SAME_DAY' | 'SIMILAR_TABLES' | 'RECENT_SEASONS' | 'ALL_TIME';

export interface BenchmarkAvailabilityGroup {
  group: BenchmarkGroupType;
  workspaceCount: number | null;
  tableCountFrom: number | null;
  tableCountTo: number | null;
  unavailableReason: AnalysisUnavailableReason | null;
}

export type BenchmarkMetricType = 'REVENUE_PER_USED_TABLE' | 'AVERAGE_ORDER_AMOUNT' | 'STAY_MINUTES' | 'SERVING_MINUTES' | 'ORDER_CHANGE_FROM_FIRST_DAY';

export interface BenchmarkGroup {
  group: BenchmarkGroupType;
  workspaceCount: number | null;
  rank: number | null;
  differenceFromMedian: number | null;
  side: 'TOP' | 'BOTTOM' | null;
  percent: number | null;
  unavailableReason: AnalysisUnavailableReason | null;
}

export interface BenchmarkMetric {
  metric: BenchmarkMetricType;
  value: number | null;
  groups: BenchmarkGroup[];
  unavailableReason: AnalysisUnavailableReason | null;
}

export type MenuKind = 'FOOD' | 'DRINK' | 'ENTRY_FEE' | 'OTHER';

export interface MenuPrice {
  productId: number;
  name: string;
  kind: MenuKind | null;
  price: number;
  workspaceCount: number | null;
  priceP25: number | null;
  priceMedian: number | null;
  priceP75: number | null;
  unavailableReason: AnalysisUnavailableReason | null;
}

export interface MenuPriceComparison {
  menus: MenuPrice[];
  menuCount: {
    value: number;
    median: number | null;
    workspaceCount: number | null;
    unavailableReason: AnalysisUnavailableReason | null;
  };
}

export interface PopularMenu {
  name: string;
  workspaceCount: number;
  workspaceShare: number;
  quantityShare: number;
  priceMedian: number;
}

export interface DailySalesRow {
  tableCount: number;
  workspaceCount: number | null;
  revenue: { p25: number; median: number; p75: number } | null;
  orders: { p25: number; median: number; p75: number } | null;
  unavailableReason: AnalysisUnavailableReason | null;
}

export interface DailySalesComparison {
  rows: DailySalesRow[];
  revenuePerExtraTable: number;
  lastDayGrowth: {
    moreTables: number;
    sameTables: number;
    moreTablesCount: number;
    sameTablesCount: number;
  };
}

export type ExpectedOrdersBasis = 'LAST_BUSINESS_DAY' | 'SIMILAR_TABLES' | 'REQUESTED';

export interface PrepMenu {
  productId: number;
  name: string;
  soldQuantity: number;
  shortageQuantity: number | null;
  recommendedQuantity: number;
}

export interface PrepQuantities {
  date: string;
  openAt: string | null;
  closeAt: string | null;
  expectedOrders: number | null;
  expectedOrdersBasis: ExpectedOrdersBasis | null;
  estimates: {
    lastBusinessDay: { orders: number | null; unavailableReason: AnalysisUnavailableReason | null } | null;
    similarTables: {
      group: BenchmarkGroupType | null;
      orders: number | null;
      workspaceCount: number | null;
      unavailableReason: AnalysisUnavailableReason | null;
    } | null;
  };
  lastDayIncreaseShare: number | null;
  base: {
    date: string;
    closed: boolean;
    orderCount: number;
    firstOrderAt: string;
    lastOrderAt: string;
    openAt: string;
    closeAt: string;
  } | null;
  menus: PrepMenu[];
  unavailableReason: AnalysisUnavailableReason | null;
}

export interface MenuSale {
  productId: number;
  name: string;
  minPrice: number;
  maxPrice: number;
  quantity: number;
  revenue: number;
  days: { date: string; quantity: number; revenue: number }[];
  kind: MenuKind | null;
}

export interface MenuSales {
  orderCount: number;
  menus: MenuSale[];
}

export interface TimeSlotQuantity {
  startAt: string;
  quantity: number;
}

export interface HalfHourlyMenuSale {
  productId: number;
  name: string;
  slots: TimeSlotQuantity[];
}

export interface SoldOutSummary {
  date: string;
  soldOutMenuCount: number;
  missedRevenueAtLeast: number | null;
  unavailableReason: AnalysisUnavailableReason | null;
}

export interface SoldOutItem {
  productId: number;
  name: string;
  price: number;
  soldOutAt: string;
  resumedAt: string | null;
  soldQuantity: number;
  ordersBefore: number | null;
  ordersBeforeWithMenu: number | null;
  ordersAfter: number | null;
  shortageQuantity: number | null;
  missedRevenue: number | null;
  missedSlots: TimeSlotQuantity[];
  unavailableReason: AnalysisUnavailableReason | null;
}

export interface SoldOutDay {
  date: string;
  missedRevenue: number | null;
  items: SoldOutItem[];
}

export interface TableUsage {
  date: string;
  tableCount: number;
  slots: { startAt: string; usedTables: number }[];
  maxUsedTables: number;
  peakFrom: string | null;
  peakUntil: string | null;
  stay: { medianMinutes: number | null; sessionCount: number; unavailableReason: AnalysisUnavailableReason | null };
  full: { minutes: number | null; freedCount: number | null; refilledCount: number | null; unavailableReason: AnalysisUnavailableReason | null };
}

export interface ServingTimes {
  date: string;
  medianMinutes: number | null;
  orderCount: number;
  hours: { startAt: string; medianMinutes: number; orderCount: number }[];
  unavailableReason: AnalysisUnavailableReason | null;
}

export interface MenuPair {
  orderCount: number;
  products: { productId: number; name: string; price: number; kind: MenuKind | null }[];
}

export interface MenuPairs {
  orderCount: number;
  pairs: MenuPair[];
}

export interface FestivalResults {
  startDate: string;
  endDate: string;
  revenue: number;
  orderCount: number;
  extraRevenue: { amount: number | null; workspaceCount: number | null; unavailableReason: AnalysisUnavailableReason | null };
  priceIncrease: { revenue: number; menuCount: number; firstRaisedOn: string } | null;
  bestHour: { startAt: string; revenue: number; orderCount: number } | null;
}

export type SettlementItemKind = 'INCOME' | 'EXPENSE';

export interface SettlementItem {
  kind: SettlementItemKind;
  name: string;
  unitPrice: number;
  quantity: number;
}

export interface SettlementInput {
  items: SettlementItem[];
  reserveAmount: number;
  memberCount: number;
  memo: string;
}

export interface Settlement extends SettlementInput {
  startDate: string;
  endDate: string;
  version: number;
  orderRevenue: number;
  totals: { income: number; expense: number; remaining: number; perMember: number | null; leftover: number | null };
}

export type RecapStatus = 'NOT_CREATED' | 'CREATING' | 'READY' | 'FAILED';

export type RecapPosterChoice = 'ORIGINAL' | 'REDRAWN';

export interface RecapPoster {
  id: number;
  kind: string;
  selected: RecapPosterChoice;
  originalUrl: string;
  redrawnUrl: string | null;
  redrawing: boolean;
}

export interface RecapVideo {
  url: string;
  durationSeconds: number;
}

export interface ReadyRecap {
  status: 'READY';
  startDate: string;
  endDate: string;
  displayName: string;
  video: RecapVideo;
  nicknameCardUrl: string | null;
  posters: RecapPoster[];
  redrawsLeft: number;
  shareToken: string;
}

// READY가 아니면 status와 startDate만 온다
export type Recap = ReadyRecap | { status: Exclude<RecapStatus, 'READY'>; startDate: string };

/** 링크를 받은 사람이 로그인 없이 보는 RECAP. 매출은 들어 있지 않다 */
export interface SharedRecap {
  startDate: string;
  endDate: string;
  displayName: string;
  video: RecapVideo;
  nicknameCardUrl: string | null;
  posters: { kind: string; url: string }[];
}

export type PrepTaskType = 'tables' | 'prices' | 'menus';
