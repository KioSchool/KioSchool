import lazyWithPreload, { PreloadablePage } from '@utils/lazyWithPreload';
import { ADMIN_ROUTES, SUPER_ADMIN_ROUTES, USER_ROUTES } from '@constants/routes';
import { PRERENDER_ROUTES, PrerenderRoute } from '@constants/prerenderRoutes';

export const Home = lazyWithPreload(() => import('@pages/user/home/Home'));
export const Info = lazyWithPreload(() => import('@pages/user/info/Info'));
export const Contact = lazyWithPreload(() => import('@pages/user/contact/Contact'));
export const Privacy = lazyWithPreload(() => import('@pages/user/privacy/Privacy'));
export const RefundPolicy = lazyWithPreload(() => import('@pages/user/refund-policy/RefundPolicy'));
export const Demo = lazyWithPreload(() => import('@pages/user/demo/Demo'));
export const MailUnsubscribe = lazyWithPreload(() => import('@pages/user/mail/MailUnsubscribe'));
export const SharedRecap = lazyWithPreload(() => import('@pages/user/recap/SharedRecap'));

export const Login = lazyWithPreload(() => import('@pages/user/Login'));
export const Register = lazyWithPreload(() => import('@pages/user/Register'));
export const ResetPassword = lazyWithPreload(() => import('@pages/user/ResetPassword'));
export const UserEmailDomain = lazyWithPreload(() => import('@pages/user/UserEmailDomain'));

export const AdminHome = lazyWithPreload(() => import('@pages/admin/AdminHome'));
export const AdminMyInfo = lazyWithPreload(() => import('@pages/admin/AdminMyInfo'));
export const AdminAccount = lazyWithPreload(() => import('@pages/admin/AdminAccount'));
export const AdminWorkspace = lazyWithPreload(() => import('@pages/admin/AdminWorkspace'));
export const AdminWorkspaceEdit = lazyWithPreload(() => import('@pages/admin/AdminWorkspaceEdit'));
export const AdminOrderRealtime = lazyWithPreload(() => import('@pages/admin/order/AdminOrderRealtime'));
export const AdminOrderStatistics = lazyWithPreload(() => import('@pages/admin/order/AdminOrderStatistics'));
export const AdminTableRealtime = lazyWithPreload(() => import('@pages/admin/table/AdminTableRealtime'));
export const AdminOrderTimeline = lazyWithPreload(() => import('@pages/admin/order/AdminOrderTimeline'));
export const AdminTotalOrder = lazyWithPreload(() => import('@pages/admin/order/AdminTotalOrder'));
export const AdminProduct = lazyWithPreload(() => import('@pages/admin/AdminProduct'));
export const AdminProductCategories = lazyWithPreload(() => import('@pages/admin/AdminProductCategories'));
export const AdminFestivalPass = lazyWithPreload(() => import('@pages/admin/AdminFestivalPass'));
export const AdminPaymentMode = lazyWithPreload(() => import('@pages/admin/AdminPaymentMode'));
export const AdminPrivacyConsentGate = lazyWithPreload(() => import('@components/admin/privacy-consent/AdminPrivacyConsentGate'));
export const AdminWorkspaceGate = lazyWithPreload(() => import('@components/admin/workspace/AdminWorkspaceGate'));
export const SentryTestPage = lazyWithPreload(() => import('@components/common/test/SentryTestPage'));

export const SuperAdminDashboard = lazyWithPreload(() => import('@pages/super-admin/SuperAdminDashboard'));
export const SuperAdminWorkspace = lazyWithPreload(() => import('@pages/super-admin/SuperAdminWorkspace'));
export const SuperAdminUser = lazyWithPreload(() => import('@pages/super-admin/SuperAdminUser'));
export const SuperAdminEmailDomainList = lazyWithPreload(() => import('@pages/super-admin/SuperAdminEmailDomainList'));
export const SuperAdminBank = lazyWithPreload(() => import('@pages/super-admin/SuperAdminBank'));
export const SuperAdminOrders = lazyWithPreload(() => import('@pages/super-admin/SuperAdminOrders'));
export const SuperAdminFestivalCalendar = lazyWithPreload(() => import('@pages/super-admin/SuperAdminFestivalCalendar'));
export const SuperAdminFestivalPass = lazyWithPreload(() => import('@pages/super-admin/SuperAdminFestivalPass'));
export const SuperAdminCache = lazyWithPreload(() => import('@pages/super-admin/SuperAdminCache'));
export const SuperAdminInquiryList = lazyWithPreload(() => import('@pages/super-admin/SuperAdminInquiryList'));
export const SuperAdminInquiryDetail = lazyWithPreload(() => import('@pages/super-admin/SuperAdminInquiryDetail'));
export const SuperAdminMailList = lazyWithPreload(() => import('@pages/super-admin/SuperAdminMailList'));
export const SuperAdminMailNew = lazyWithPreload(() => import('@pages/super-admin/SuperAdminMailNew'));
export const SuperAdminMailSettings = lazyWithPreload(() => import('@pages/super-admin/SuperAdminMailSettings'));
export const SuperAdminMailDetail = lazyWithPreload(() => import('@pages/super-admin/SuperAdminMailDetail'));
export const SuperAdminMailCampaignList = lazyWithPreload(() => import('@pages/super-admin/SuperAdminMailCampaignList'));
export const SuperAdminMailCampaignNew = lazyWithPreload(() => import('@pages/super-admin/SuperAdminMailCampaignNew'));
export const SuperAdminMailCampaignDetail = lazyWithPreload(() => import('@pages/super-admin/SuperAdminMailCampaignDetail'));
export const SuperAdminAcquisitionSurvey = lazyWithPreload(() => import('@pages/super-admin/SuperAdminAcquisitionSurvey'));
export const SuperAdminDonationClicks = lazyWithPreload(() => import('@pages/super-admin/SuperAdminDonationClicks'));

const PRERENDERED_PAGES: Record<PrerenderRoute, PreloadablePage> = {
  [USER_ROUTES.HOME]: Home,
  [USER_ROUTES.INFO]: Info,
  [USER_ROUTES.PRIVACY]: Privacy,
  [USER_ROUTES.REFUND_POLICY]: RefundPolicy,
  [USER_ROUTES.DEMO]: Demo,
};

const LANDING_PATHS: string[] = [USER_ROUTES.HOME, USER_ROUTES.INFO, USER_ROUTES.CONTACT, USER_ROUTES.PRIVACY, USER_ROUTES.DEMO];
const LANDING_PAGES: PreloadablePage[] = [Home, Info, Contact, Privacy, Demo, Login, Register];

const ADMIN_ENTRY_PATHS: string[] = [USER_ROUTES.LOGIN, USER_ROUTES.REGISTER, USER_ROUTES.RESET_PASSWORD, USER_ROUTES.EMAIL_DOMAINS];
const ADMIN_PAGES: PreloadablePage[] = [
  Login,
  AdminHome,
  AdminMyInfo,
  AdminAccount,
  AdminWorkspace,
  AdminWorkspaceEdit,
  AdminOrderRealtime,
  AdminOrderStatistics,
  AdminTableRealtime,
  AdminOrderTimeline,
  AdminTotalOrder,
  AdminProduct,
  AdminProductCategories,
  AdminFestivalPass,
  AdminPaymentMode,
  AdminPrivacyConsentGate,
  AdminWorkspaceGate,
];

const SUPER_ADMIN_PAGES: PreloadablePage[] = [
  SuperAdminDashboard,
  SuperAdminWorkspace,
  SuperAdminUser,
  SuperAdminEmailDomainList,
  SuperAdminBank,
  SuperAdminOrders,
  SuperAdminFestivalCalendar,
  SuperAdminFestivalPass,
  SuperAdminCache,
  SuperAdminInquiryList,
  SuperAdminInquiryDetail,
  SuperAdminMailList,
  SuperAdminMailNew,
  SuperAdminMailSettings,
  SuperAdminMailDetail,
  SuperAdminMailCampaignList,
  SuperAdminMailCampaignNew,
  SuperAdminMailCampaignDetail,
  SuperAdminAcquisitionSurvey,
  SuperAdminDonationClicks,
];

function normalizePathname(pathname: string) {
  return pathname.replace(/\/+$/, '') || USER_ROUTES.HOME;
}

function isPrerenderRoute(path: string): path is PrerenderRoute {
  return (PRERENDER_ROUTES as readonly string[]).includes(path);
}

export function getPrerenderedPage(pathname: string): PreloadablePage | undefined {
  const path = normalizePathname(pathname);
  if (!isPrerenderRoute(path)) return undefined;
  return PRERENDERED_PAGES[path];
}

// 손님 주문 화면에서는 아무것도 미리 받지 않는다(축제 현장 모바일 데이터)
export function getNearbyPages(pathname: string): PreloadablePage[] {
  const path = normalizePathname(pathname);

  if (path.startsWith(SUPER_ADMIN_ROUTES.HOME)) return SUPER_ADMIN_PAGES;
  if (path.startsWith(ADMIN_ROUTES.HOME) || ADMIN_ENTRY_PATHS.includes(path)) return ADMIN_PAGES;
  if (LANDING_PATHS.includes(path)) return LANDING_PAGES;
  return [];
}
