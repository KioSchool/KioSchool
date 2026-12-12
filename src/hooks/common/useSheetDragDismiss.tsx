import { MouseEvent, PointerEvent, useLayoutEffect, useRef, useState } from 'react';
import { PanInfo, animate, useDragControls, useMotionValue, useReducedMotion } from 'framer-motion';

const DISMISS_OFFSET_RATIO = 0.25;
const DISMISS_VELOCITY_PX_PER_S = 500;
// 손가락이 이만큼도 안 움직였으면 누른 것으로 보고 버튼 클릭을 살린다
const CLICK_SLOP_PX = 10;
const EXIT_DURATION_S = 0.2;

function useSheetDragDismiss(onDismiss: () => void) {
  const [panel, setPanel] = useState<HTMLDivElement | null>(null);
  const [isScrollable, setIsScrollable] = useState(false);
  const draggedRef = useRef(false);
  const dragControls = useDragControls();
  const y = useMotionValue(0);
  const prefersReducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (!panel) return undefined;

    y.jump(0);
    const measure = () => setIsScrollable(panel.scrollHeight > panel.clientHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(panel);
    Array.from(panel.children).forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, [panel, y]);

  // 창 안이 스크롤되면 세로 터치를 스크롤에 내주고, 위 손잡이에서만 끌어 닫는다
  const handlePanelPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    draggedRef.current = false;
    if (isScrollable) return;
    dragControls.start(event);
  };

  const handleGrabberPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!isScrollable) return;
    dragControls.start(event);
  };

  const handleDrag = (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.y) > CLICK_SLOP_PX) draggedRef.current = true;
  };

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const height = panel?.offsetHeight ?? 0;
    const isFlung = info.offset.y > 0 && info.velocity.y > DISMISS_VELOCITY_PX_PER_S;
    if (info.offset.y < height * DISMISS_OFFSET_RATIO && !isFlung) return;

    if (prefersReducedMotion) {
      onDismiss();
      return;
    }
    animate(y, height, { duration: EXIT_DURATION_S, ease: 'easeIn' }).then(onDismiss);
  };

  const handleClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (!draggedRef.current) return;
    draggedRef.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  return {
    panelRef: setPanel,
    y,
    dragControls,
    isScrollable,
    handlePanelPointerDown,
    handleGrabberPointerDown,
    handleDrag,
    handleDragEnd,
    handleClickCapture,
  };
}

export default useSheetDragDismiss;
