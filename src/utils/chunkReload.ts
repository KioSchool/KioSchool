import * as Sentry from '@sentry/react';

const RELOADED_KEY = 'kioschool:stale-chunk-reloaded';

// 배포하면 옛 청크 파일이 지워져, 이미 열려 있던 화면이 다음 화면 코드를 받지 못한다. 새 index.html을 받도록 한 번만 새로고침한다.
// 새로고침 뒤 화면이 그려지기 전에 또 실패하면 옛 청크가 아니라 다른 문제라, 되풀이하지 않고 오류 화면을 보인다
export function reloadForStaleChunk(error: unknown): boolean {
  if (!navigator.onLine) return false;

  try {
    if (window.sessionStorage.getItem(RELOADED_KEY)) return false;
    window.sessionStorage.setItem(RELOADED_KEY, String(Date.now()));
  } catch {
    return false;
  }

  Sentry.captureMessage('옛 청크를 받지 못해 새로고침', { level: 'warning', extra: { error: String(error) } });
  window.location.reload();
  return true;
}

// 화면이 제대로 그려졌으면 다음 배포 때 다시 한 번 새로고침할 수 있게 지운다
export function clearStaleChunkReload() {
  try {
    window.sessionStorage.removeItem(RELOADED_KEY);
  } catch {
    // 저장소를 못 쓰면 reloadForStaleChunk도 새로고침하지 않는다
  }
}
