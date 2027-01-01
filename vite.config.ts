import { sentryVitePlugin } from '@sentry/vite-plugin';
/* eslint-disable import/no-extraneous-dependencies */
import * as path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { vitePrerenderPlugin } from 'vite-prerender-plugin';
import tsconfigPaths from 'vite-tsconfig-paths';
import { PRERENDER_ROUTES } from './src/constants/prerenderRoutes';

const EMOTION_SERVER_ALIASES = [
  { find: /^@emotion\/react$/, replacement: path.resolve(__dirname, 'node_modules/@emotion/react/dist/emotion-react.esm.js') },
  { find: /^@emotion\/styled$/, replacement: path.resolve(__dirname, 'node_modules/@emotion/styled/dist/emotion-styled.esm.js') },
  { find: /^@emotion\/styled\/base$/, replacement: path.resolve(__dirname, 'node_modules/@emotion/styled/base/dist/emotion-styled-base.esm.js') },
  {
    find: /^@emotion\/use-insertion-effect-with-fallbacks$/,
    replacement: path.resolve(__dirname, 'node_modules/@emotion/use-insertion-effect-with-fallbacks/dist/emotion-use-insertion-effect-with-fallbacks.esm.js'),
  },
];

// browser 필드가 가리키는 UMD 파일은 Vite 8에서 default import가 컴포넌트가 아닌 모듈 객체가 되어 달력을 열 때 화면이 죽는다
const DATE_PICKER_ALIAS = { find: /^react-datepicker$/, replacement: path.resolve(__dirname, 'node_modules/react-datepicker/dist/es/index.js') };

const API_PROXY_TARGET = process.env.API_PROXY_TARGET ?? 'http://localhost:8080';

const PREVIEW_PROXY_PREFIXES = ['/api'];
const ORIGINAL_PREVIEW_URL = '__kioschoolOriginalPreviewUrl';

// vite 는 configurePreviewServer 훅을 내장 프록시보다 먼저 실행한다. 그 사이 vite-prerender-plugin 이
// 확장자 없는 req.url 을 /index.html 로 바꿔버려, preview 에서 /api/* 가 프록시에 닿지 못한다.
function capturePreviewUrl(): Plugin {
  return {
    name: 'kioschool:capture-preview-url',
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        (req as unknown as Record<string, unknown>)[ORIGINAL_PREVIEW_URL] = req.url;
        next();
      });
    },
  };
}

function restorePreviewProxyUrl(): Plugin {
  return {
    name: 'kioschool:restore-preview-proxy-url',
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const originalUrl = (req as unknown as Record<string, unknown>)[ORIGINAL_PREVIEW_URL];
        const isProxied = typeof originalUrl === 'string' && PREVIEW_PROXY_PREFIXES.some((prefix) => originalUrl.startsWith(prefix));

        if (isProxied) req.url = originalUrl as string;
        next();
      });
    },
  };
}

export default defineConfig({
  resolve: {
    alias: [...EMOTION_SERVER_ALIASES, DATE_PICKER_ALIAS],
  },
  plugins: [
    react(),
    tsconfigPaths(),
    capturePreviewUrl(),
    ...vitePrerenderPlugin({
      renderTarget: '#root',
      prerenderScript: path.resolve(__dirname, 'src/prerender.tsx'),
      additionalPrerenderRoutes: [...PRERENDER_ROUTES],
    }),
    restorePreviewProxyUrl(),
    sentryVitePlugin({
      org: 'kioschool',
      project: 'kio-school',
      reactComponentAnnotation: {
        enabled: true,
      },
    }),
  ],
  server: {
    host: '0.0.0.0',
    port: 3000,
    open: false,
    hmr: {
      overlay: true,
    },
    proxy: {
      '/api': {
        target: API_PROXY_TARGET,
        changeOrigin: true,
      },
    },
  },
  preview: {
    port: 3000,
    strictPort: true,
    proxy: {
      '/api': {
        target: API_PROXY_TARGET,
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'build',
    sourcemap: true,
    // Vite 8 기본값은 safari16.4·chrome111부터라, 그보다 오래된 손님 폰에서도 열리게 Vite 7 때 기준을 지킨다
    target: ['chrome107', 'edge107', 'firefox104', 'safari16'],
    rollupOptions: {
      output: {
        // 직접 둬야 vite-prerender-plugin 기본 묶음(react-dom/server+랜딩을 진입점이 import)이 꺼지고, react를 안 빼면 server 청크로 끌려가 앱이 다시 받는다
        codeSplitting: {
          // 켜 두면 여러 청크가 함께 쓰는 react까지 server 청크에 들어가 첫 화면이 react-dom/server를 받는다
          includeDependenciesRecursively: false,
          groups: [
            { name: 'prerender-server', test: /node_modules\/react-dom\/.*server/, priority: 2 },
            { name: 'react', test: /node_modules\/(react|react-dom|scheduler)\//, priority: 1 },
          ],
        },
      },
    },
  },
});
