import { RefObject, useCallback, useLayoutEffect, useState } from 'react';

const NO_HIDDEN_ROWS = { products: 0, components: 0 };

function countRowsBelow(list: HTMLElement, selector: string, visibleBottom: number) {
  return [...list.querySelectorAll(selector)].filter((row) => Math.floor(row.getBoundingClientRect().bottom) > visibleBottom).length;
}

// 목록 아래로 가려진 줄 수를 센다. 안내가 목록 위에 겹쳐 뜨므로 안내에 덮이는 줄도 가려진 것으로 센다
function useHiddenRowCount(listRef: RefObject<HTMLElement | null>, contentKey: string, hintHeight: number) {
  const [hiddenRows, setHiddenRows] = useState(NO_HIDDEN_ROWS);

  const measure = useCallback(() => {
    const list = listRef.current;
    if (!list) return;

    const listBottom = Math.ceil(list.getBoundingClientRect().bottom);
    const isOverflowing = countRowsBelow(list, '[data-order-row]', listBottom) > 0;
    const visibleBottom = listBottom - hintHeight;
    const next = isOverflowing
      ? {
          products: countRowsBelow(list, '[data-order-row="product"]', visibleBottom),
          components: countRowsBelow(list, '[data-order-row="component"]', visibleBottom),
        }
      : NO_HIDDEN_ROWS;
    setHiddenRows((prev) => (prev.products === next.products && prev.components === next.components ? prev : next));
  }, [listRef, hintHeight]);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    list.addEventListener('scroll', measure, { passive: true });
    return () => {
      observer.disconnect();
      list.removeEventListener('scroll', measure);
    };
  }, [listRef, contentKey, measure]);

  return hiddenRows;
}

export default useHiddenRowCount;
