import ReactDOM from 'react-dom/client';
import './index.css';
import { BrowserRouter, createRoutesFromChildren, matchRoutes, Routes, useLocation, useNavigationType } from 'react-router-dom';
import { CookiesProvider } from 'react-cookie';
import * as Sentry from '@sentry/react';
import React from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { URLS } from '@constants/urls';
import type { SentryEnvironment } from '@constants/sentry';
import { SENTRY_CONFIG } from '@constants/sentry';
import { isReportableError } from '@utils/sentryErrorFilter';
import { initAnalytics } from '@utils/analytics';
import { captureAcquisitionContext } from '@utils/acquisitionContext';
import EnvironmentIndicator from '@components/common/EnvironmentIndicator';
import { getPrerenderedPage } from '@pages/lazyPages';
import SentryErrorFallback from './components/common/fallback/SentryErrorFallback';
import App from './App';

const environment = import.meta.env.VITE_ENVIRONMENT as SentryEnvironment;
const gaId = import.meta.env.VITE_GA_ID;

const sentryRates = SENTRY_CONFIG.RATES_BY_ENV[environment] ?? SENTRY_CONFIG.RATES_BY_ENV.production;

initAnalytics(gaId, environment);
captureAcquisitionContext();

Sentry.init({
  dsn: URLS.SENTRY_DSN,
  environment,
  integrations: [
    Sentry.reactRouterV6BrowserTracingIntegration({
      useEffect: React.useEffect,
      useLocation,
      useNavigationType,
      createRoutesFromChildren,
      matchRoutes,
    }),
    Sentry.consoleLoggingIntegration({ levels: [...SENTRY_CONFIG.CONSOLE_LEVELS] }),
  ],
  enableLogs: true,
  sendDefaultPii: true,
  ...sentryRates,
  tracePropagationTargets: URLS.SENTRY_TRACE_PROPAGATION_TARGETS,
  // 인터셉터를 우회해 전역 unhandled 경로로 잡히는 이벤트(예: 취소된 요청의 CanceledError,
  // 새어나온 예상 4xx)를 전송 직전에 드롭한다. 인터셉터와 동일한 판정 함수를 공유한다.
  beforeSend(event, hint) {
    if (!isReportableError(hint?.originalException)) {
      return null;
    }
    return event;
  },
});
// 화면 녹화 코드(약 120KB)는 첫 화면을 받은 뒤 붙인다. 붙기 전에 난 오류에는 녹화가 없다
const SENTRY_REPLAY_DELAY_MS = 3000;
window.addEventListener(
  'load',
  () => {
    window.setTimeout(() => {
      import('@utils/sentryReplay').then(({ default: replayIntegration }) => Sentry.addIntegration(replayIntegration())).catch(() => undefined);
    }, SENTRY_REPLAY_DELAY_MS);
  },
  { once: true },
);

export const SentryRoutes = Sentry.withSentryReactRouterV6Routing(Routes);

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

function renderApp() {
  root.render(
    <Sentry.ErrorBoundary fallback={() => <SentryErrorFallback />}>
      <HelmetProvider>
        <EnvironmentIndicator />
        <BrowserRouter>
          <CookiesProvider>
            <App />
          </CookiesProvider>
        </BrowserRouter>
      </HelmetProvider>
    </Sentry.ErrorBoundary>,
  );
}

// 미리 그린 HTML이 있는 화면은 그 화면 코드를 받은 뒤 그린다. 먼저 그리면 Suspense 대체 화면이 HTML을 지워 빈 화면이 깜빡인다
const prerenderedPage = getPrerenderedPage(window.location.pathname);
if (prerenderedPage) {
  prerenderedPage
    .preload()
    .catch(() => undefined)
    .then(renderApp);
} else {
  renderApp();
}
