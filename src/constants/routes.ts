import { UserAccountFilter } from '@@types/index';
import type { FestivalPassLocation } from '@constants/analytics';

export const USER_ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  RESET_PASSWORD: '/reset-password',
  INFO: '/info',
  CONTACT: '/contact',
  PRIVACY: '/privacy',
  REFUND_POLICY: '/refund-policy',
  DEMO: '/demo',
  EMAIL_DOMAINS: '/email-domains',
  MAIL_UNSUBSCRIBE: '/mail/unsubscribe',
  SHARED_RECAP: '/recap/:shareToken',
} as const;

export const ORDER_ROUTES = {
  ORDER: '/order',
  ORDER_BASKET: '/order-basket',
  ORDER_PAY: '/order-pay',
  ORDER_WAIT: '/order-wait',
  ORDER_COMPLETE: '/order-complete',
  ORDER_HISTORY: '/order-history',
  BILL_PAY: '/bill-pay',
} as const;

export const ADMIN_ROUTES = {
  HOME: '/admin',
  MY_INFO: '/admin/my-info',
  REGISTER_ACCOUNT: '/admin/register-account',

  WORKSPACE: '/admin/workspace/:workspaceId',
  WORKSPACE_EDIT: '/admin/workspace/:workspaceId/edit',
  WORKSPACE_PAYMENT_MODE: '/admin/workspace/:workspaceId/payment',

  ORDER_REALTIME: '/admin/workspace/:workspaceId/order/realtime',
  TABLE_REALTIME: '/admin/workspace/:workspaceId/table/realtime',
  ORDER_STATISTICS: '/admin/workspace/:workspaceId/order/statistics',
  ORDER_TIMELINE: '/admin/workspace/:workspaceId/order-timeline',
  TOTAL_ORDER: '/admin/workspace/:workspaceId/total-order',

  PRODUCTS: '/admin/workspace/:workspaceId/products',
  PRODUCTS_CATEGORIES: '/admin/workspace/:workspaceId/products/categories',

  FESTIVAL_PASS: '/admin/workspace/:workspaceId/festival-pass',
} as const;

export const SUPER_ADMIN_ROUTES = {
  HOME: '/super-admin',
  WORKSPACE: '/super-admin/workspace',
  USER: '/super-admin/user',
  EMAIL: '/super-admin/email',
  BANK: '/super-admin/bank',
  DASHBOARD: '/super-admin/dashboard',
  ORDERS: '/super-admin/orders',
  FESTIVAL_CALENDAR: '/super-admin/festival-calendar',
  CACHE: '/super-admin/cache',
  INQUIRIES: '/super-admin/inquiries',
  INQUIRY_DETAIL: '/super-admin/inquiries/:inquiryId',
  MAIL: '/super-admin/mail',
  MAIL_NEW: '/super-admin/mail/new',
  MAIL_SETTINGS: '/super-admin/mail/settings',
  MAIL_DETAIL: '/super-admin/mail/:threadId',
  MAIL_CAMPAIGNS: '/super-admin/mail/campaigns',
  MAIL_CAMPAIGN_NEW: '/super-admin/mail/campaigns/new',
  MAIL_CAMPAIGN_DETAIL: '/super-admin/mail/campaigns/:campaignId',
  ACQUISITION_SURVEY: '/super-admin/acquisition-survey',
  DONATION_CLICKS: '/super-admin/donation-clicks',
  // 디스코드 입금 알림이 이 주소로 연결한다
  FESTIVAL_PASS: '/super-admin/festival-pass',
} as const;

export const TEST_ROUTES = {
  SENTRY_TEST: '/sentry-test',
} as const;

// 열 때 API를 부르지 않는 화면이라 서버가 내려가도 그대로 보여 주고 서버 상태도 확인하지 않는다
export const SERVER_INDEPENDENT_ROUTES: readonly string[] = [
  USER_ROUTES.HOME,
  USER_ROUTES.INFO,
  USER_ROUTES.CONTACT,
  USER_ROUTES.PRIVACY,
  USER_ROUTES.REFUND_POLICY,
  USER_ROUTES.DEMO,
];

export const DEMO_STEP_PARAM = 'step';

export const DEMO_ENTRY_PARAM = 'from';

export const getDemoEntryPath = (entry: string, step?: number) => {
  const params = new URLSearchParams({ [DEMO_ENTRY_PARAM]: entry });
  if (step !== undefined) params.set(DEMO_STEP_PARAM, String(step));
  return `${USER_ROUTES.DEMO}?${params.toString()}`;
};

export const getSharedRecapPath = (shareToken: string) => `/recap/${shareToken}`;

export const getAdminWorkspacePath = (workspaceId: string | number) => `/admin/workspace/${workspaceId}`;

export const getAdminProductsPath = (workspaceId: string | number) => `/admin/workspace/${workspaceId}/products`;

export const getAdminTableRealtimePath = (workspaceId: string | number) => `/admin/workspace/${workspaceId}/table/realtime`;

export const getAdminOrderRealtimePath = (workspaceId: string | number) => `/admin/workspace/${workspaceId}/order/realtime`;

export const PRODUCT_EDITOR_PARAM = 'add';

export const PRODUCT_EDITOR_VALUE = {
  SINGLE: 'single',
  SET: 'set',
} as const;

export type ProductEditorValue = typeof PRODUCT_EDITOR_VALUE[keyof typeof PRODUCT_EDITOR_VALUE];

export const getAdminProductAddPath = (workspaceId: string | number, value: ProductEditorValue) =>
  `${getAdminProductsPath(workspaceId)}?${PRODUCT_EDITOR_PARAM}=${value}`;

export const FESTIVAL_PASS_CHECKOUT_PARAM = 'checkout';

export const FESTIVAL_PASS_FROM_PARAM = 'from';

export const getAdminFestivalPassPath = (workspaceId: string | number) => `/admin/workspace/${workspaceId}/festival-pass`;

/** 이 주소로 들어와 결제하면 결제 창을 연 곳에 location이 남는다 */
export const getAdminFestivalPassPathFrom = (workspaceId: string | number, location: FestivalPassLocation) =>
  `${getAdminFestivalPassPath(workspaceId)}?${FESTIVAL_PASS_FROM_PARAM}=${location}`;

export const getAdminFestivalPassCheckoutPath = (workspaceId: string | number, location: FestivalPassLocation) =>
  `${getAdminFestivalPassPath(workspaceId)}?${FESTIVAL_PASS_CHECKOUT_PARAM}=${location}`;

export function getSuperAdminWorkspacePath(query: { keyword: string }): string {
  return `${SUPER_ADMIN_ROUTES.WORKSPACE}?name=${encodeURIComponent(query.keyword)}`;
}

export function getSuperAdminUserSearchPath(query: { keyword: string }): string {
  return `${SUPER_ADMIN_ROUTES.USER}?name=${encodeURIComponent(query.keyword)}`;
}

export function getSuperAdminUserPath(query: { accountFilter: UserAccountFilter }): string {
  return `${SUPER_ADMIN_ROUTES.USER}?account=${query.accountFilter}`;
}

export function getSuperAdminOrdersPath(query?: { workspaceId?: number }): string {
  if (!query?.workspaceId) return SUPER_ADMIN_ROUTES.ORDERS;
  return `${SUPER_ADMIN_ROUTES.ORDERS}?workspaceId=${query.workspaceId}`;
}

export const getSuperAdminInquiryPath = (inquiryId: string | number) => `/super-admin/inquiries/${inquiryId}`;

export const getSuperAdminMailPath = (threadId: string | number) => `/super-admin/mail/${threadId}`;

export const getSuperAdminMailCampaignPath = (campaignId: string | number) => `/super-admin/mail/campaigns/${campaignId}`;

export function getSuperAdminMailNewPath(workspaceId?: number): string {
  if (!workspaceId) return SUPER_ADMIN_ROUTES.MAIL_NEW;
  return `${SUPER_ADMIN_ROUTES.MAIL_NEW}?workspaceId=${workspaceId}`;
}
