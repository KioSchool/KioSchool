import { Location } from 'react-router-dom';
import type { FestivalPass } from './festivalPass';

export interface Order {
  tableNumber: number;
  phoneNumber: string;
  customerName: string;
  orderProducts: Array<OrderProduct>;
  totalPrice: number;
  status: OrderStatus;
  paymentMethod: OrderPaymentMethod | null;
  cancelReason: string;
  orderNumber: number;
  orderSession: OrderSession | null;
  id: number;
  createdAt: string;
  updatedAt: string;
}

export interface OrderProductBase {
  productId: number;
  quantity: number;
  productPrice: number;
}

export interface OrderWebsocket {
  type: 'CREATED' | 'UPDATED';
  data: Order;
}

export const GHOST_TYPE = {
  NONE: 'NONE',
  USER: 'USER',
  BATCH: 'BATCH',
} as const;
export type GhostType = typeof GHOST_TYPE[keyof typeof GHOST_TYPE];

export interface OrderSession {
  expectedEndAt: string;
  endAt: string | null;
  tableNumber: number;
  usageTime: number;
  totalOrderPrice: number;
  orderCount: number;
  ghostType: GhostType;
  id: number;
  createdAt: string;
  updatedAt: string;
}

export interface OrderSessionWithOrder extends OrderSession {
  orders: Array<Order>;
  customerName: string;
}

export interface OrderProduct extends OrderProductBase {
  productName: string;
  isServed: boolean;
  servedCount: number;
  totalPrice: number;
  discountPrice?: number | null;
  components?: OrderProductComponent[];
  id: number;
  createdAt: string;
  updatedAt: string;
}

export interface OrderProductComponent {
  id: number;
  name: string;
  quantity: number;
  totalQuantity: number;
  servedCount: number;
  displayOrder: number;
}

export enum ProductStatus {
  SELLING = 'SELLING',
  SOLD_OUT = 'SOLD_OUT',
  HIDDEN = 'HIDDEN',
}

export enum ProductType {
  SINGLE = 'SINGLE',
  SET = 'SET',
}

export interface Product {
  name: string;
  description: string;
  price: number;
  status: ProductStatus;
  imageUrl: string;
  id: number;
  createdAt: string;
  updatedAt: string;
  productCategory: ProductCategory | null;
  // 할인 전 금액은 price + discountPrice다. 일반 상품은 null이다
  discountPrice?: number | null;
  // 일반 상품은 빈 배열이다
  components?: ProductComponent[];
}

export interface AdminConditionProduct {
  id: number;
  name: string;
  status: ProductStatus;
}

export interface ProductComponent {
  name: string;
  quantity: number;
  displayOrder: number;
}

export interface AdminSetComponent extends ProductComponent {
  id: number;
  conditionProduct: AdminConditionProduct | null;
}

export interface LinkedSet {
  id: number;
  name: string;
  effectiveStatus: ProductStatus;
}

export interface AdminProduct extends Product {
  type: ProductType;
  originalPrice: number | null;
  discountPrice: number | null;
  effectiveStatus: ProductStatus;
  components: AdminSetComponent[];
  linkedSets: LinkedSet[];
}

export interface SetProductComponentRequest {
  name: string;
  quantity: number;
  conditionProductId: number | null;
}

export interface SetProductRequest {
  workspaceId: number;
  productId?: number;
  name: string;
  description: string;
  productCategoryId: number | null;
  originalPrice: number;
  discountPrice: number;
  components: SetProductComponentRequest[];
}

export interface ProductCategory {
  id: number;
  name: string;
  index: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface ProductAddedImage extends Product {
  image: {};
}
export type ProductEdit = Omit<ProductAddedImage, 'createdAt' | 'updatedAt' | 'imageUrl'>;

export interface ProductStateType {
  name: string;
  description: string;
  price: number;
  productId?: string;
  workspaceId: string | undefined;
  productCategoryId: string | number;
}

export interface ProductActionType {
  type: string;
  payload: any;
}

export interface Workspace {
  name: string;
  description: string;
  owner: User;
  products: Array<Product>;
  productCategories: Array<ProductCategory>;
  images: Array<WorkspaceImage>;
  notice: string;
  tableCount: number;
  isOnboarding: boolean;
  workspaceSetting: WorkspaceSetting;
  id: number;
  createdAt: string;
  updatedAt: string;
  memo: string;
}

export const PRACTICE_STATUS = {
  RUNNING: 'running',
  DONE: 'done',
  SKIPPED: 'skipped',
} as const;

export type PracticeStatus = typeof PRACTICE_STATUS[keyof typeof PRACTICE_STATUS];

export interface OnboardingPractice {
  status: PracticeStatus;
  step: number;
  sessionId: number | null;
  // 연습 1단계에 이 기기에서 '사용 시작'으로 연 세션. 이 세션만 연습 세션으로 잡아야 손님 세션 주문을 취소하지 않는다.
  pendingSessionId: number | null;
  // 2단계에서 3단계로 넘어갈 때 연습 세션에 있던 주문. 연습을 끝낼 때 이 주문만 취소해야 나중에 들어온 손님 주문이 남는다.
  orderIds: number[];
  handledOrderCount: number;
  // 이 기기에서 연습을 마지막으로 진행한 시각(ms). 연습 주문이 들어오기 전에 오래 멈춘 연습은 진행 중으로 보지 않는다.
  updatedAt: number;
}

// 서버에 없는 온보딩 진행 기록. 주점마다 브라우저에 남는다.
export interface OnboardingLocalProgress {
  paymentSaved: boolean;
  qrDownloaded: boolean;
  deferred: boolean;
  practice: OnboardingPractice | null;
  reportedSteps: string[];
}

export interface FocalPoint {
  x: number;
  y: number;
}

export interface WorkspaceImage {
  url: string;
  id: number;
  focalPoint: FocalPoint;
  createdAt: string;
  updatedAt: string;
}

export interface WorkspaceImageSlot {
  image: WorkspaceImage | File | null;
  focalPoint: FocalPoint;
}

export interface WorkspaceSetting {
  useOrderSessionTimeLimit: boolean;
  orderSessionTimeLimitMinutes: number;
  usePostpaid: boolean;
  id: number;
  createdAt: string;
  updatedAt: string;
}

export interface Sort {
  sorted: boolean;
  empty: boolean;
  unsorted: boolean;
}

export interface Pageable {
  pageNumber: number;
  pageSize: number;
  sort: Sort;
  offset: number;
  paged: boolean;
  unpaged: boolean;
}

export interface PaginationResponse<T> {
  content: T[];
  pageable: Pageable;
  totalPages: number;
  totalElements: number;
  last: boolean;
  number: number;
  size: number;
  numberOfElements: number;
  sort: Sort;
  first: boolean;
  empty: boolean;
}

export enum OrderStatus {
  PAID = 'PAID',
  SERVED = 'SERVED',
  CANCELLED = 'CANCELLED',
  NOT_PAID = 'NOT_PAID',
}

export enum PaymentMethod {
  TOSS = 'TOSS',
  KAKAOPAY = 'KAKAOPAY',
  BANK_TRANSFER = 'BANK_TRANSFER',
}

// 송금수단이 아니라 후불 주점에서 송금 화면 없이 넣은 주문이라는 기록이라 PaymentMethod와 따로 둔다
export const POSTPAID_PAYMENT_METHOD = 'POSTPAID';
export type OrderPaymentMethod = PaymentMethod | typeof POSTPAID_PAYMENT_METHOD;

export enum UserRole {
  ADMIN = 'ADMIN',
  SUPER_ADMIN = 'SUPER_ADMIN',
}

export interface User {
  name: string;
  email: string | null;
  role: UserRole;
  account: Account | null;
  accountUrl: string;
  id: number;
  createdAt: string;
  updatedAt: string;
  // 동의 기능 전에 가입해 개인정보 동의 기록이 없는 계정. 이 값을 모르는 예전 API는 보내지 않는다
  privacyConsentRequired?: boolean;
  // 이 값을 모르는 예전 API는 보내지 않는다. 없으면 축제 패스 화면을 열지 않는다
  festivalPass?: FestivalPass;
}

export interface Account {
  bank: Bank;
  accountNumber: string;
  accountHolder: string;
  // 금액 없이 저장돼 있어 손님 화면이 &amount=를 붙인다(null = 꺼짐)
  tossAccountUrl: string | null;
  // 옛 API 응답에는 이 칸이 없다(undefined = 꺼짐)
  kakaoPayAccountUrl?: string | null;
  id: number;
  createdAt: string;
  updatedAt: string;
}

export interface Bank {
  name: string;
  code: string;
  tossName: string | null;
  id: number;
  createdAt: string;
  updatedAt: string;
}

export interface EmailDomain {
  name: string;
  domain: string;
  id: number;
  createdAt: string;
  updatedAt: string;
}

export interface TablePosition {
  x: number;
  y: number;
}

export interface Table {
  tableNumber: number;
  tableHash: string;
  orderSession: OrderSession | null;
  position: TablePosition | null;
  id: number;
  createdAt: string;
  updatedAt: string;
}

export const RIGHT_SIDEBAR_ACTION = {
  OPEN: 'OPEN',
  CLOSE: 'CLOSE',
} as const;

export type RightSidebarAction = typeof RIGHT_SIDEBAR_ACTION[keyof typeof RIGHT_SIDEBAR_ACTION];

interface OpenSidebarOptions {
  action: typeof RIGHT_SIDEBAR_ACTION.OPEN;
  location: Location;
  title: string;
  subtitle?: string;
  content: React.ReactNode;
}

interface CloseSidebarOptions {
  action: typeof RIGHT_SIDEBAR_ACTION.CLOSE;
  location?: never;
  title?: never;
  subtitle?: never;
  content?: never;
}

export type ExternalRightSidebarOptions = OpenSidebarOptions | CloseSidebarOptions;

export type ButtonSize = 'xs' | 'sm' | 'md';
export type ButtonColor = 'kio_orange' | 'blue_gray';

export interface DashboardWorkspace {
  name: string;
  notice: string;
  memo: string;
  occupiedTables: number;
  totalTables: number;
}

export interface DashboardStats {
  totalSales: number;
  totalOrderCount: number;
  averageOrderAmount: number;
}

export interface TopSellingProduct {
  product: Product;
  totalQuantity: number;
}

export interface DashboardResponse {
  dashboardWorkspaceInfo: DashboardWorkspace;
  stats: DashboardStats;
  topSellingProducts: TopSellingProduct[];
  recentOrders: Order[];
  outOfStockProducts: Product[];
}

export interface PreviousDayComparison {
  revenueGrowthRate: number;
  orderCountDifference: number;
}

export interface HourlySales {
  hour: number;
  orderCount: number;
  revenue: number;
}

export interface PopularProductItem {
  productId: number;
  name: string;
  value: number;
}

export interface PopularProducts {
  byQuantity: PopularProductItem[];
  byReorderRate: PopularProductItem[];
  byRevenue: PopularProductItem[];
}

export interface DailyStatistics {
  referenceDate: string;
  totalSalesVolume: number;
  totalRevenue: number;
  averageOrderAmount: number;
  totalOrders: number;
  averageOrdersPerTable: number;
  tableTurnoverRate: number;
  averageStayTimeMinutes: number;
  previousDayComparison: PreviousDayComparison | null;
  salesByHour: HourlySales[];
  popularProducts: PopularProducts;
  isRealTime: boolean;
  lastUpdated: string;
  // 예전 API는 보내지 않는다
  firstOrderAt?: string | null;
  lastOrderAt?: string | null;
}

// Super Admin 전용 타입
export interface UserStats {
  total: number;
  newLast7Days: number;
  newLast30Days: number;
}

export interface WorkspaceStats {
  total: number;
  newLast7Days: number;
  newLast30Days: number;
  onboardingCompletionRate: number;
}

export interface RevenueStats {
  totalRevenueAllTime: number;
  totalOrdersAllTime: number;
  totalRevenueLast30Days: number;
  totalOrdersLast30Days: number;
}

export interface DailyPoint {
  date: string;
  revenue: number;
  orders: number;
}

export interface WorkspaceRankItem {
  workspaceId: number;
  workspaceName: string;
  revenue: number;
  orders: number;
}

export interface DashboardFunnel {
  totalUsers: number;
  workspacesCreated: number;
  onboardingCompleted: number;
  hadFirstOrder: number;
}

export interface OnboardingDistributionBucket {
  label: string;
  count: number;
}

export interface OnboardingTimeStats {
  averageMinutes: number;
  medianMinutes: number;
  neverCreatedCount: number;
  distribution: OnboardingDistributionBucket[];
}

export interface DashboardInsights {
  dailyLast30Days: DailyPoint[];
  activeWorkspacesLast7Days: number;
  activeWorkspacesLast30Days: number;
  averageOrderValue: number;
  cancelledOrdersLast30Days: number;
  totalOrdersForCancelRate: number;
  topWorkspaces: WorkspaceRankItem[];
  funnel: DashboardFunnel;
  onboardingTimeStats: OnboardingTimeStats;
}

export interface SuperAdminDashboard {
  users: UserStats;
  workspaces: WorkspaceStats;
  revenue: RevenueStats;
  insights: DashboardInsights;
}

export interface WorkspaceUserSummary {
  id: number;
  loginId: string;
  name: string;
  email: string | null;
}

export interface SuperAdminWorkspace {
  id: number;
  name: string;
  owner: WorkspaceUserSummary;
  schoolName: string;
  isOnboarding: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface WorkspaceAdminDetail {
  id: number;
  name: string;
  owner: User;
  ownerLoginId: string;
  description: string;
  notice: string;
  memo: string;
  tableCount: number;
  memberCount: number;
  productCount: number;
  isOnboarding: boolean;
  workspaceSetting: WorkspaceSetting;
  createdAt: string;
  updatedAt: string;
}

export interface SuperAdminOrder {
  id: number;
  workspaceId: number;
  workspaceName: string;
  tableNumber: number;
  customerName: string;
  orderProducts: Array<OrderProduct>;
  totalPrice: number;
  status: OrderStatus;
  paymentMethod: OrderPaymentMethod | null;
  orderNumber: number;
  createdAt: string;
  updatedAt: string;
}

export type UserAccountFilter = 'CONNECTED' | 'NOT_CONNECTED' | 'TOSS_NOT_CONNECTED';

export interface SuperAdminUserWorkspace {
  id: number;
  name: string;
  isOwner: boolean;
}

export interface SuperAdminUser {
  id: number;
  loginId: string;
  name: string;
  email: string | null;
  schoolName: string;
  role: UserRole;
  account: Account | null;
  workspaces: SuperAdminUserWorkspace[];
  createdAt: string;
}

export interface AccountConnectionStatus {
  totalUsers: number;
  usersWithAccount: number;
  usersWithoutAccount: number;
  connectionRate: number;
  usersWithToss: number;
  tossRateOfTotal: number;
  tossRateOfAccount: number;
}

export interface OrdersFilter {
  workspaceId: string;
  statuses: OrderStatus[];
  startDate: string;
  endDate: string;
}

export type CardTemplate = 'SINGLE_TROPHY' | 'STORY_NUMBERS' | 'MILESTONE';

export interface CardPayload {
  totalRevenue?: number;
  totalOrders?: number;
  averageOrderAmount?: number;
  tableCount?: number;
  averageStayMinutes?: number;
  cohortAverageRatio?: number;
  absoluteValue?: number;
  milestoneStep?: number;
}

export interface MetricSummary {
  key: string;
  label: string;
  value: string;
  percentile: number | null;
  milestoneStep: number | null;
  rank: number;
  highlighted: boolean;
}

export interface InsightCardResponse {
  referenceDate: string;
  template: CardTemplate;
  bestMetricKey: string | null;
  bestMetricPercentile: number | null;
  headline: string;
  payload: CardPayload;
  topMetrics: MetricSummary[];
}

export interface FestivalWorkspace {
  statisticId: number;
  workspaceId: number;
  workspaceName: string;
  universityName: string;
  totalOrders: number;
  totalRevenue: number;
  averageOrderAmount: number;
  tableTurnoverRate: number;
  averageStayTimeMinutes: number;
  peakHour: number | null;
  excluded: boolean;
}

export interface FestivalMonthSummary {
  totalFestivalDays: number;
  uniqueUniversities: number;
  totalOrders: number;
  totalRevenue: number;
  busiestDay: string | null;
}

export interface FestivalUniversityStats {
  universityName: string;
  festivalDays: number;
  totalOrders: number;
  totalRevenue: number;
}

export interface FestivalWorkspaceRankItem {
  workspaceId: number;
  workspaceName: string;
  universityName: string;
  ownerName: string;
  ownerEmail: string | null;
  festivalDays: number;
  totalOrders: number;
  totalRevenue: number;
  averageOrderAmount: number;
}

export interface FestivalCalendar {
  monthSummary: FestivalMonthSummary;
  universityBreakdown: FestivalUniversityStats[];
  workspaceRanking: FestivalWorkspaceRankItem[];
  calendar: Record<string, FestivalWorkspace[]>;
}
