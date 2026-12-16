import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getNearbyPages } from '@pages/lazyPages';

// 지금 화면의 API 요청·이미지와 대역을 다투지 않게 조금 뒤에 받는다
const NEARBY_PAGE_PRELOAD_DELAY_MS = 1500;

function usePreloadNearbyPages() {
  const { pathname } = useLocation();

  useEffect(() => {
    const pages = getNearbyPages(pathname);
    if (pages.length === 0) return undefined;

    const timer = window.setTimeout(() => {
      pages.forEach((page) => page.preload().catch(() => undefined));
    }, NEARBY_PAGE_PRELOAD_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [pathname]);
}

export default usePreloadNearbyPages;
