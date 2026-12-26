import { RefObject, useEffect, useLayoutEffect, useState } from 'react';
import useElementWidth from '@hooks/common/useElementWidth';

const MIN_VISIBLE_COUNT = 1;

// 목록이 maxHeight 안에 들어올 때까지 뒤에서부터 하나씩 줄인 개수를 돌려준다
function useFittingItemCount(listRef: RefObject<HTMLElement | null>, contentKey: string, totalCount: number, maxHeight: number) {
  const width = useElementWidth(listRef);
  const [isFontReady, setIsFontReady] = useState(() => document.fonts.status === 'loaded');
  const measureKey = [width, isFontReady, contentKey].join('|');
  const [measured, setMeasured] = useState({ measureKey, count: totalCount });
  const count = measured.measureKey === measureKey ? measured.count : totalCount;

  // 웹폰트가 늦게 오면 글자 폭이 달라져 다시 재야 한다
  useEffect(() => {
    let isMounted = true;
    document.fonts.ready.then(() => {
      if (isMounted) setIsFontReady(true);
    });
    return () => {
      isMounted = false;
    };
  }, []);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list || count <= MIN_VISIBLE_COUNT || list.offsetHeight <= maxHeight) return;
    setMeasured({ measureKey, count: count - 1 });
  }, [listRef, measureKey, count, maxHeight]);

  return count;
}

export default useFittingItemCount;
