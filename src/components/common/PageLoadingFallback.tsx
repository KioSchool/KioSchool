import { useLayoutEffect } from 'react';
import { loadingManager } from '@utils/loadingManager';

// 첫 화면 뒤 아직 받지 않은 화면으로 가면 Suspense가 이전 화면을 지운다. 빈 화면 대신 API 로딩과 같은 표시를 띄운다
function PageLoadingFallback() {
  // 화면이 그려지는 커밋 안에서 내려야 로딩 표시가 새 화면 위에 한 프레임 남지 않는다
  useLayoutEffect(() => {
    loadingManager.increment();
    return () => loadingManager.decrement();
  }, []);

  return null;
}

export default PageLoadingFallback;
