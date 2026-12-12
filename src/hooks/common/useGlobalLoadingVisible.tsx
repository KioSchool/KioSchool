import { useEffect, useRef, useState } from 'react';
import { useAtomValue } from 'jotai';
import { loadingCountAtom } from '@jotai/atoms';

// 1초 안의 기다림은 흐름이 끊기지 않아 따로 표시할 필요가 없다(Nielsen 응답 시간 한계). 낮추면 느린 망에서 화면을 옮길 때마다 덮개가 뜬다.
const SHOW_DELAY_MS = 1000;
// 표시 직후 응답이 오면 덮개가 번쩍이고 사라지므로, 한 번 띄우면 이만큼은 유지한다.
const MIN_VISIBLE_MS = 300;
// 응답을 그린 뒤 다음 요청을 보내는 화면은 요청 수가 잠깐 0이 되므로, 이만큼 안에 다시 오면 같은 기다림으로 이어 본다.
const HIDE_GRACE_MS = 100;

function useGlobalLoadingVisible(): boolean {
  const loading = useAtomValue(loadingCountAtom) > 0;
  const [visible, setVisible] = useState(false);
  const shownAtRef = useRef(0);
  const waitStartedAtRef = useRef<number | null>(null);

  // 아래 effect보다 먼저 선언해야 같은 커밋에서 기다리기 시작한 시각이 먼저 잡힌다.
  useEffect(() => {
    if (loading) {
      waitStartedAtRef.current ??= Date.now();
      return undefined;
    }

    const resetTimerId = setTimeout(() => {
      waitStartedAtRef.current = null;
    }, HIDE_GRACE_MS);
    return () => clearTimeout(resetTimerId);
  }, [loading]);

  useEffect(() => {
    if (loading === visible) return undefined;

    if (loading) {
      const waitedMs = Date.now() - (waitStartedAtRef.current ?? Date.now());
      const showTimerId = setTimeout(() => {
        shownAtRef.current = Date.now();
        setVisible(true);
      }, Math.max(0, SHOW_DELAY_MS - waitedMs));
      return () => clearTimeout(showTimerId);
    }

    const remainingMs = MIN_VISIBLE_MS - (Date.now() - shownAtRef.current);
    const hideTimerId = setTimeout(() => setVisible(false), Math.max(HIDE_GRACE_MS, remainingMs));
    return () => clearTimeout(hideTimerId);
  }, [loading, visible]);

  return visible;
}

export default useGlobalLoadingVisible;
