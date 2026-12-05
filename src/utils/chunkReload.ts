const RELOADED_AT_KEY = 'kioschool:stale-chunk-reloaded-at';

// 새로고침 뒤에도 또 실패하면 옛 청크가 아니라 다른 문제다. 그때는 새로고침을 되풀이하지 않고 오류 화면을 보인다
const RELOAD_COOLDOWN_MS = 60 * 1000;

function hasReloadedRecently() {
  const reloadedAt = Number(window.sessionStorage.getItem(RELOADED_AT_KEY));
  return reloadedAt > 0 && Date.now() - reloadedAt < RELOAD_COOLDOWN_MS;
}

// 배포하면 옛 청크 파일이 지워져, 이미 열려 있던 화면이 다음 화면 코드를 받지 못한다. 새 index.html을 받도록 한 번만 새로고침한다.
export function reloadForStaleChunk(): boolean {
  if (!navigator.onLine) return false;

  try {
    if (hasReloadedRecently()) return false;
    window.sessionStorage.setItem(RELOADED_AT_KEY, String(Date.now()));
  } catch {
    return false;
  }

  window.location.reload();
  return true;
}
