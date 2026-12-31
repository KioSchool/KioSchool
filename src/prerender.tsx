import { ComponentType } from 'react';
import createCache from '@emotion/cache';
import { CacheProvider } from '@emotion/react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { Route, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import type { PrerenderArguments, PrerenderResult } from 'vite-prerender-plugin';
import Home from '@pages/user/home/Home';
import Info from '@pages/user/info/Info';
import Privacy from '@pages/user/privacy/Privacy';
import RefundPolicy from '@pages/user/refund-policy/RefundPolicy';
import Demo from '@pages/user/demo/Demo';
import { getMarketingHeadElements, getMarketingSeoByPathname } from '@constants/marketingSeo';
import { PRERENDERED_PATH_META_NAME } from '@constants/appShell';
import { PRERENDER_ROUTES, PrerenderRoute } from '@constants/prerenderRoutes';
import { USER_ROUTES } from '@constants/routes';

const EMOTION_CACHE_KEY = 'css';

const PRERENDER_PAGES: Record<PrerenderRoute, ComponentType> = {
  [USER_ROUTES.HOME]: Home,
  [USER_ROUTES.INFO]: Info,
  [USER_ROUTES.PRIVACY]: Privacy,
  [USER_ROUTES.REFUND_POLICY]: RefundPolicy,
  [USER_ROUTES.DEMO]: Demo,
};

interface FakeNode {
  parentNode: FakeElement | null;
}

interface FakeStyleSheet {
  cssRules: string[];
  insertRule: (rule: string, index: number) => void;
}

interface FakeElement extends FakeNode {
  children: FakeNode[];
  firstChild: FakeNode | null;
  nextSibling: FakeNode | null;
  sheet?: FakeStyleSheet;
  setAttribute: (_name: string, _value: string) => void;
  appendChild: (node: FakeNode) => FakeNode;
  insertBefore: (node: FakeNode, _before?: FakeNode | null) => FakeNode;
  removeChild: (node: FakeNode) => FakeNode;
}

interface FakeDocument {
  head: FakeElement;
  styleSheets: Array<{ ownerNode: FakeElement } & FakeStyleSheet>;
  querySelectorAll: (_selector: string) => FakeElement[];
  createElement: (tagName: string) => FakeElement;
  createTextNode: (text: string) => FakeNode & { textContent: string };
}

function createFakeElement(styleSheets: FakeDocument['styleSheets'], tagName: string): FakeElement {
  const element: FakeElement = {
    children: [],
    firstChild: null,
    nextSibling: null,
    parentNode: null,
    setAttribute: () => undefined,
    appendChild(node) {
      node.parentNode = element;
      element.children.push(node);
      element.firstChild = element.children[0] ?? null;
      return node;
    },
    insertBefore(node) {
      node.parentNode = element;
      element.children.push(node);
      element.firstChild = element.children[0] ?? null;
      return node;
    },
    removeChild(node) {
      element.children = element.children.filter((child) => child !== node);
      element.firstChild = element.children[0] ?? null;
      return node;
    },
  };

  if (tagName === 'style') {
    const sheet: FakeStyleSheet = {
      cssRules: [],
      insertRule(rule) {
        sheet.cssRules.push(rule);
      },
    };
    element.sheet = sheet;
    styleSheets.push({ ownerNode: element, ...sheet });
  }

  return element;
}

function installPrerenderDocument(): FakeDocument {
  const styleSheets: FakeDocument['styleSheets'] = [];
  const head = createFakeElement(styleSheets, 'head');
  const fakeDocument: FakeDocument = {
    head,
    styleSheets,
    querySelectorAll: () => [],
    createElement: (tagName) => createFakeElement(styleSheets, tagName),
    createTextNode: (text) => ({
      parentNode: null,
      textContent: text,
    }),
  };

  Object.defineProperty(globalThis, 'document', {
    value: fakeDocument,
    configurable: true,
    writable: true,
  });

  return fakeDocument;
}

function getPathname(url: string) {
  return new URL(url, 'https://kio-school.com').pathname;
}

export async function prerender({ url }: PrerenderArguments): Promise<PrerenderResult> {
  const fakeDocument = installPrerenderDocument();
  const pathname = getPathname(url);
  const seo = getMarketingSeoByPathname(pathname);
  const cache = createCache({ key: EMOTION_CACHE_KEY });

  const html = renderToString(
    <CacheProvider value={cache}>
      <HelmetProvider>
        <StaticRouter location={pathname}>
          <Routes>
            {PRERENDER_ROUTES.map((route) => {
              const Page = PRERENDER_PAGES[route];
              return <Route key={route} path={route} element={<Page />} />;
            })}
          </Routes>
        </StaticRouter>
      </HelmetProvider>
    </CacheProvider>,
  );

  const headElements = getMarketingHeadElements(pathname);
  // 이 문서가 SPA fallback 으로 다른 경로에 서빙됐는지 index.html 가드가 판별하는 근거다.
  headElements.add({ type: 'meta', props: { name: PRERENDERED_PATH_META_NAME, content: pathname } });
  const cssRules = fakeDocument.styleSheets.flatMap((sheet) => sheet.cssRules);
  const insertedIds = Object.keys(cache.inserted);
  if (cssRules.length > 0) {
    headElements.add({
      type: 'style',
      props: {
        'data-emotion': `${cache.key} ${insertedIds.join(' ')}`,
      },
      children: cssRules.join(''),
    });
  }

  return {
    html,
    head: {
      lang: 'ko',
      title: seo.title,
      elements: headElements,
    },
  };
}
