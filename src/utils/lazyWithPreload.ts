import { ComponentType, createElement, lazy, LazyExoticComponent, useState } from 'react';
import { reloadForStaleChunk } from './chunkReload';

interface PageModule {
  default: ComponentType;
}

export interface PreloadablePage {
  (): ReturnType<typeof createElement>;
  preload: () => Promise<PageModule>;
}

const NEVER_SETTLES = new Promise<never>(() => undefined);

// React.lazy는 이미 받은 모듈도 처음 그릴 때 한 번 멈춰(대체 화면이 프리렌더 HTML을 지우고 깜빡임) 받아 둔 모듈은 바로 그린다
function lazyWithPreload(factory: () => Promise<PageModule>): PreloadablePage {
  let loadedModule: PageModule | undefined;
  let pending: Promise<PageModule> | undefined;

  const preload = () => {
    pending ??= factory().then(
      (module) => {
        loadedModule = module;
        return module;
      },
      (error) => {
        pending = undefined;
        throw error;
      },
    );
    return pending;
  };

  // 그릴 때 실패하면 배포로 지워진 옛 청크일 수 있어 새로고침한다. 새로고침하는 동안은 대체 화면(스플래시)을 유지한다
  const LazyPage = lazy(() =>
    preload().catch((error) => {
      if (reloadForStaleChunk(error)) return NEVER_SETTLES;
      throw error;
    }),
  );

  function PreloadablePageComponent() {
    // 처음 고른 컴포넌트를 유지해야 모듈이 도착한 뒤 다시 그릴 때 통째로 새로 마운트되지 않는다
    const [Page] = useState<ComponentType | LazyExoticComponent<ComponentType>>(() => loadedModule?.default ?? LazyPage);

    return createElement(Page);
  }

  PreloadablePageComponent.preload = preload;
  return PreloadablePageComponent;
}

export default lazyWithPreload;
