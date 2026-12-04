import { defineConfig, devices } from '@playwright/test';
import { ADMIN_STORAGE_STATE, API_PORT, API_URL, COMPOSE_FILE, FE_PORT, FE_URL } from './stack';

const STACK_START_TIMEOUT_MS = 180_000;
const STACK_STOP_TIMEOUT_MS = 30_000;

// 이미지를 직접 지정하면 로컬에만 있을 수 있어 받지 않는다
const getPullPolicy = () => {
  if (process.env.E2E_API_IMAGE) return 'missing';
  return 'always';
};

export default defineConfig({
  testDir: '.',
  outputDir: './test-results',
  workers: 1,
  reporter: [['list'], ['html', { open: 'never', outputFolder: './report' }]],
  expect: { timeout: 10_000 },
  use: {
    baseURL: FE_URL,
    channel: 'chrome',
    locale: 'ko-KR',
    timezoneId: 'Asia/Seoul',
    colorScheme: 'light',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'setup', testMatch: 'admin.setup.ts' },
    {
      name: 'e2e',
      testMatch: '*.spec.ts',
      dependencies: ['setup'],
      use: { ...devices['Desktop Chrome'], channel: 'chrome', viewport: { width: 1440, height: 900 }, storageState: ADMIN_STORAGE_STATE },
    },
  ],
  webServer: [
    {
      name: 'API',
      command: `docker compose -f "${COMPOSE_FILE}" up --force-recreate`,
      env: { E2E_API_PULL_POLICY: getPullPolicy() },
      url: `${API_URL}/actuator/health`,
      timeout: STACK_START_TIMEOUT_MS,
      gracefulShutdown: { signal: 'SIGINT', timeout: STACK_STOP_TIMEOUT_MS },
    },
    {
      name: 'FE',
      command: `yarn start --port ${FE_PORT} --strictPort`,
      cwd: '..',
      url: FE_URL,
      // .env.development.local에 GA ID를 넣어 둔 PC에서도 테스트 이벤트가 실제 주점 id로 GA에 쌓이지 않게 비운다
      env: { API_PROXY_TARGET: `http://localhost:${API_PORT}`, VITE_WS_URL: `${API_URL}/ws`, VITE_GA_ID: '' },
    },
  ],
});
