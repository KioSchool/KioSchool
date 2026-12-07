import { useEffect, useRef, useState } from 'react';
import { useAtomValue } from 'jotai';
import { loadingCountAtom } from '@jotai/atoms';

// 1초 안의 기다림은 흐름이 끊기지 않아 따로 표시할 필요가 없다(Nielsen 응답 시간 한계). 낮추면 느린 망에서 화면을 옮길 때마다 덮개가 뜬다.
const SHOW_DELAY_MS = 1000;
// 표시 직후 응답이 오면 덮개가 번쩍이고 사라지므로, 한 번 띄우면 이만큼은 유지한다.
const MIN_VISIBLE_MS = 300;
// 요청이 이어서 나갈 때 덮개가 꺼졌다 다시 켜지지 않게, 끄기 전에 다음 요청을 잠깐 기다린다.
const HIDE_GRACE_MS = 100;

function useGlobalLoadingVisible(): boolean {
  const loading = useAtomValue(loadingCountAtom) > 0;
  const [visible, setVisible] = useState(false);
  const shownAtRef = useRef(0);

  useEffect(() => {
    if (loading === visible) return undefined;

    if (loading) {
      const showTimerId = setTimeout(() => {
        shownAtRef.current = Date.now();
        setVisible(true);
      }, SHOW_DELAY_MS);
      return () => clearTimeout(showTimerId);
    }

    const remainingMs = MIN_VISIBLE_MS - (Date.now() - shownAtRef.current);
    const hideTimerId = setTimeout(() => setVisible(false), Math.max(HIDE_GRACE_MS, remainingMs));
    return () => clearTimeout(hideTimerId);
  }, [loading, visible]);

  return visible;
}

export default useGlobalLoadingVisible;
