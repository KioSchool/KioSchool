import { RefObject, useEffect } from 'react';

/** 가로로만 스크롤되는 줄을 일반 마우스 휠로도 넘기게 한다. 줄 끝에 닿으면 페이지 스크롤로 넘어간다 */
function useHorizontalWheelScroll(ref: RefObject<HTMLElement>) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const handleWheel = (event: WheelEvent) => {
      if (event.deltaX !== 0) return;

      const maxScrollLeft = element.scrollWidth - element.clientWidth;
      const nextScrollLeft = Math.min(Math.max(element.scrollLeft + event.deltaY, 0), maxScrollLeft);
      if (nextScrollLeft === element.scrollLeft) return;

      event.preventDefault();
      element.scrollLeft = nextScrollLeft;
    };

    // React의 onWheel은 passive라 preventDefault가 먹지 않는다
    element.addEventListener('wheel', handleWheel, { passive: false });
    return () => element.removeEventListener('wheel', handleWheel);
  }, [ref]);
}

export default useHorizontalWheelScroll;
