import { replayIntegration } from '@sentry/react';

// 동적 import로만 불러 Sentry 화면 녹화 코드가 첫 묶음에 들어가지 않게 한다
export default replayIntegration;
