import { useLayoutEffect } from 'react';
import useAppShellReveal from '@hooks/common/useAppShellReveal';
import { clearStaleChunkReload } from '@utils/chunkReload';

// 라우트와 같은 Suspense 안에 두어, 화면 코드를 받는 동안에는 스플래시를 유지한다
function AppShellReveal() {
  useAppShellReveal();
  useLayoutEffect(() => clearStaleChunkReload(), []);

  return null;
}

export default AppShellReveal;
