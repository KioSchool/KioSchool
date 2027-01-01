import { Suspense } from 'react';
import styled from '@emotion/styled';
import { Route, Navigate } from 'react-router-dom';
import { Global } from '@emotion/react';
import { ToastContainer } from 'react-toastify';
import { SentryRoutes } from 'src';
import Order from '@pages/user/order/Order';
import LoadingModal from '@components/common/modal/LoadingModal';
import AuthErrorListener from '@components/common/AuthErrorListener';
import { globalStyles } from '@styles/globalStyles';
import OrderBasket from '@pages/user/order/OrderBasket';
import OrderPay from '@pages/user/order/OrderPay';
import OrderComplete from '@pages/user/order/OrderComplete';
import OrderHistory from '@pages/user/order/OrderHistory';
import BillPay from '@pages/user/order/BillPay';
import useNetworkStatusNotifier from '@hooks/useNetworkStatusNotifier';
import useServerHealth from '@hooks/useServerHealth';
import useScrollToTop from '@hooks/useScrollToTop';
import useSentryContext from '@hooks/common/useSentryContext';
import useAnalytics from '@hooks/common/useAnalytics';
import usePreloadNearbyPages from '@hooks/common/usePreloadNearbyPages';
import ServerErrorFallback from '@components/common/fallback/ServerErrorFallback';
import AppShellReveal from '@components/common/AppShellReveal';
import PageLoadingFallback from '@components/common/PageLoadingFallback';
import OrderWait from '@pages/user/order/OrderWait';
import { ADMIN_ROUTES, ORDER_ROUTES, SUPER_ADMIN_ROUTES, TEST_ROUTES, USER_ROUTES } from '@constants/routes';
import {
  AdminAccount,
  AdminFestivalPass,
  AdminHome,
  AdminMyInfo,
  AdminOrderRealtime,
  AdminOrderStatistics,
  AdminOrderTimeline,
  AdminPaymentMode,
  AdminPrivacyConsentGate,
  AdminProduct,
  AdminProductCategories,
  AdminTableRealtime,
  AdminTotalOrder,
  AdminWorkspace,
  AdminWorkspaceEdit,
  AdminWorkspaceGate,
  Contact,
  Demo,
  Home,
  Info,
  Login,
  MailUnsubscribe,
  SharedRecap,
  Privacy,
  RefundPolicy,
  Register,
  ResetPassword,
  SentryTestPage,
  SuperAdminAcquisitionSurvey,
  SuperAdminBank,
  SuperAdminCache,
  SuperAdminDashboard,
  SuperAdminDonationClicks,
  SuperAdminEmailDomainList,
  SuperAdminFestivalCalendar,
  SuperAdminFestivalPass,
  SuperAdminInquiryDetail,
  SuperAdminInquiryList,
  SuperAdminMailCampaignDetail,
  SuperAdminMailCampaignList,
  SuperAdminMailCampaignNew,
  SuperAdminMailDetail,
  SuperAdminMailList,
  SuperAdminMailNew,
  SuperAdminMailSettings,
  SuperAdminOrders,
  SuperAdminUser,
  SuperAdminWorkspace,
  UserEmailDomain,
} from '@pages/lazyPages';
import PcOnlyLayout from '@components/common/layout/PcOnlyLayout';
import NoZoomLayout from '@components/common/layout/NoZoomLayout';

const Wrapper = styled.div`
  display: contents;
`;

function App() {
  useSentryContext();
  useAnalytics();
  useNetworkStatusNotifier();
  useScrollToTop();
  usePreloadNearbyPages();
  const { isServerHealthy, isChecking, error, manualRetry } = useServerHealth();

  if (!isServerHealthy && !isChecking) {
    return <ServerErrorFallback error={error} onRetry={manualRetry} isRetrying={isChecking} />;
  }

  return (
    <Wrapper>
      <AuthErrorListener />
      <ToastContainer
        position="top-right"
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <Suspense fallback={<PageLoadingFallback />}>
        <AppShellReveal />
        <SentryRoutes>
          <Route path={USER_ROUTES.HOME} element={<Home />} />
          <Route path={USER_ROUTES.INFO} element={<Info />} />
          <Route path={USER_ROUTES.CONTACT} element={<Contact />} />
          <Route path={USER_ROUTES.PRIVACY} element={<Privacy />} />
          <Route path={USER_ROUTES.REFUND_POLICY} element={<RefundPolicy />} />
          <Route path={USER_ROUTES.DEMO} element={<Demo />} />
          <Route path={USER_ROUTES.MAIL_UNSUBSCRIBE} element={<MailUnsubscribe />} />
          <Route path={USER_ROUTES.SHARED_RECAP} element={<SharedRecap />} />

          <Route element={<NoZoomLayout />}>
            <Route path={ORDER_ROUTES.ORDER} element={<Order />} />
            <Route path={ORDER_ROUTES.ORDER_BASKET} element={<OrderBasket />} />
            <Route path={ORDER_ROUTES.ORDER_PAY} element={<OrderPay />} />
            <Route path={ORDER_ROUTES.ORDER_WAIT} element={<OrderWait />} />
            <Route path={ORDER_ROUTES.ORDER_COMPLETE} element={<OrderComplete />} />
            <Route path={ORDER_ROUTES.ORDER_HISTORY} element={<OrderHistory />} />
            <Route path={ORDER_ROUTES.BILL_PAY} element={<BillPay />} />
          </Route>

          <Route path={SUPER_ADMIN_ROUTES.HOME} element={<Navigate to={SUPER_ADMIN_ROUTES.DASHBOARD} replace />} />
          <Route path={SUPER_ADMIN_ROUTES.WORKSPACE} element={<SuperAdminWorkspace />} />
          <Route path={SUPER_ADMIN_ROUTES.USER} element={<SuperAdminUser />} />
          <Route path={SUPER_ADMIN_ROUTES.EMAIL} element={<SuperAdminEmailDomainList />} />
          <Route path={SUPER_ADMIN_ROUTES.BANK} element={<SuperAdminBank />} />
          <Route path={SUPER_ADMIN_ROUTES.DASHBOARD} element={<SuperAdminDashboard />} />
          <Route path={SUPER_ADMIN_ROUTES.ORDERS} element={<SuperAdminOrders />} />
          <Route path={SUPER_ADMIN_ROUTES.FESTIVAL_CALENDAR} element={<SuperAdminFestivalCalendar />} />
          <Route path={SUPER_ADMIN_ROUTES.CACHE} element={<SuperAdminCache />} />
          <Route path={SUPER_ADMIN_ROUTES.INQUIRIES} element={<SuperAdminInquiryList />} />
          <Route path={SUPER_ADMIN_ROUTES.INQUIRY_DETAIL} element={<SuperAdminInquiryDetail />} />
          <Route path={SUPER_ADMIN_ROUTES.MAIL} element={<SuperAdminMailList />} />
          <Route path={SUPER_ADMIN_ROUTES.MAIL_NEW} element={<SuperAdminMailNew />} />
          <Route path={SUPER_ADMIN_ROUTES.MAIL_SETTINGS} element={<SuperAdminMailSettings />} />
          <Route path={SUPER_ADMIN_ROUTES.MAIL_CAMPAIGNS} element={<SuperAdminMailCampaignList />} />
          <Route path={SUPER_ADMIN_ROUTES.MAIL_CAMPAIGN_NEW} element={<SuperAdminMailCampaignNew />} />
          <Route path={SUPER_ADMIN_ROUTES.MAIL_CAMPAIGN_DETAIL} element={<SuperAdminMailCampaignDetail />} />
          <Route path={SUPER_ADMIN_ROUTES.MAIL_DETAIL} element={<SuperAdminMailDetail />} />
          <Route path={SUPER_ADMIN_ROUTES.ACQUISITION_SURVEY} element={<SuperAdminAcquisitionSurvey />} />
          <Route path={SUPER_ADMIN_ROUTES.DONATION_CLICKS} element={<SuperAdminDonationClicks />} />
          <Route path={SUPER_ADMIN_ROUTES.FESTIVAL_PASS} element={<SuperAdminFestivalPass />} />

          <Route path={USER_ROUTES.LOGIN} element={<Login />} />
          <Route path={ADMIN_ROUTES.MY_INFO} element={<AdminMyInfo />} />

          <Route element={<PcOnlyLayout />}>
            <Route path={USER_ROUTES.REGISTER} element={<Register />} />
            <Route path={USER_ROUTES.RESET_PASSWORD} element={<ResetPassword />} />
            <Route path={USER_ROUTES.EMAIL_DOMAINS} element={<UserEmailDomain />} />

            <Route element={<AdminPrivacyConsentGate />}>
              <Route path={ADMIN_ROUTES.HOME} element={<AdminHome />} />
              <Route path={ADMIN_ROUTES.REGISTER_ACCOUNT} element={<AdminAccount />} />
              <Route path={ADMIN_ROUTES.FESTIVAL_PASS} element={<AdminFestivalPass />} />
              <Route path={ADMIN_ROUTES.WORKSPACE} element={<AdminWorkspace />} />
              <Route element={<AdminWorkspaceGate />}>
                <Route path={ADMIN_ROUTES.WORKSPACE_EDIT} element={<AdminWorkspaceEdit />} />
                <Route path={ADMIN_ROUTES.ORDER_REALTIME} element={<AdminOrderRealtime />} />
                <Route path={ADMIN_ROUTES.ORDER_STATISTICS} element={<AdminOrderStatistics />} />
                <Route path={ADMIN_ROUTES.TABLE_REALTIME} element={<AdminTableRealtime />} />
                <Route path={ADMIN_ROUTES.ORDER_TIMELINE} element={<AdminOrderTimeline />} />
                <Route path={ADMIN_ROUTES.TOTAL_ORDER} element={<AdminTotalOrder />} />
                <Route path={ADMIN_ROUTES.PRODUCTS} element={<AdminProduct />} />
                <Route path={ADMIN_ROUTES.PRODUCTS_CATEGORIES} element={<AdminProductCategories />} />
                <Route path={ADMIN_ROUTES.WORKSPACE_PAYMENT_MODE} element={<AdminPaymentMode />} />
              </Route>
            </Route>

            <Route path={TEST_ROUTES.SENTRY_TEST} element={<SentryTestPage />} />
          </Route>
        </SentryRoutes>
      </Suspense>
      <Global styles={globalStyles} />
      <LoadingModal />
    </Wrapper>
  );
}

export default App;
