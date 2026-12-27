import { PointerEvent, RefObject, useEffect, useRef, useState } from 'react';
import { Table, TablePosition } from '@@types/index';
import { extendStroke, getCellAt, getNearestCell, getStrokePlacements, isSamePosition, PlacementStroke, TablePlacement } from '@utils/tablePlacement';

const PRIMARY_BUTTON = 0;
const EDGE_ZONE_PX = 24;
const EDGE_SCROLL_PX_PER_MS = 0.26;

function getEdgeScrollDirection(stroke: PlacementStroke, box: DOMRect, pointer: { clientX: number; clientY: number }) {
  if (stroke.axis === null) return 0;

  const direction = Math.sign(stroke.end[stroke.axis] - stroke.start[stroke.axis]);
  const [offset, near, far] = stroke.axis === 'x' ? [pointer.clientX, box.left, box.right] : [pointer.clientY, box.top, box.bottom];
  const isAtEdge = direction > 0 ? offset > far - EDGE_ZONE_PX : offset < near + EDGE_ZONE_PX;

  return isAtEdge ? direction : 0;
}

interface UseTableTapPlacementParams {
  isEnabled: boolean;
  scrollRef: RefObject<HTMLDivElement>;
  gridRef: RefObject<HTMLDivElement>;
  queue: Table[];
  isOccupied: (position: TablePosition) => boolean;
  onPlace: (placements: TablePlacement[]) => void;
}

/**
 * 배치도의 빈 칸을 누르거나 그어 번호 순서대로 놓는다.
 * - 손을 떼기 전까지는 놓일 번호만 미리 보여 주고, 떼는 순간 한 번에 놓는다.
 * - 터치는 긋는 동작이 배치도 스크롤이라 누르기만 받는다.
 */
function useTableTapPlacement({ isEnabled, scrollRef, gridRef, queue, isOccupied, onPlace }: UseTableTapPlacementParams) {
  const pointerRef = useRef({ clientX: 0, clientY: 0 });
  const [hoveredCell, setHoveredCell] = useState<TablePosition | null>(null);
  const [stroke, setStroke] = useState<PlacementStroke | null>(null);

  const getPlacements = (target: PlacementStroke) => getStrokePlacements(target, queue, isOccupied);

  // 긋는 손이 배치도 끝에 닿아 있는 동안에는 손이 멈춰 있어도 계속 스크롤하며 줄을 늘린다
  useEffect(() => {
    if (!stroke) return undefined;

    let frame = 0;
    let previousTime = performance.now();
    const scrollAtEdge = (time: number) => {
      frame = requestAnimationFrame(scrollAtEdge);
      const elapsed = Math.max(0, time - previousTime);
      previousTime = time;

      const box = scrollRef.current;
      const grid = gridRef.current;
      if (!box || !grid) return;

      const direction = getEdgeScrollDirection(stroke, box.getBoundingClientRect(), pointerRef.current);
      if (direction === 0) return;

      const distance = direction * elapsed * EDGE_SCROLL_PX_PER_MS;
      if (stroke.axis === 'x') box.scrollLeft += distance;
      if (stroke.axis === 'y') box.scrollTop += distance;

      const { clientX, clientY } = pointerRef.current;
      const cell = getNearestCell(grid.getBoundingClientRect(), clientX, clientY);
      setStroke((previous) => previous && extendStroke(previous, cell));
    };

    frame = requestAnimationFrame(scrollAtEdge);
    return () => cancelAnimationFrame(frame);
  }, [stroke, scrollRef, gridRef]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || event.button !== PRIMARY_BUTTON) return;

    const cell = getCellAt(event.currentTarget.getBoundingClientRect(), event.clientX, event.clientY);
    if (!cell || isOccupied(cell) || queue.length === 0) return;

    if (event.pointerType !== 'touch') event.currentTarget.setPointerCapture(event.pointerId);
    pointerRef.current = { clientX: event.clientX, clientY: event.clientY };
    setStroke({ start: cell, end: cell, axis: null });
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return;

    const { clientX, clientY } = event;
    const gridRect = event.currentTarget.getBoundingClientRect();
    pointerRef.current = { clientX, clientY };

    const cell = getCellAt(gridRect, clientX, clientY);
    setHoveredCell((previous) => (isSamePosition(previous, cell) ? previous : cell));
    setStroke((previous) => previous && extendStroke(previous, getNearestCell(gridRect, clientX, clientY)));
  };

  const handlePointerUp = () => {
    if (!stroke) return;

    onPlace(getPlacements(stroke));
    setStroke(null);
  };

  const cancelPlacement = () => {
    setStroke(null);
    setHoveredCell(null);
  };

  const handlePointerLeave = () => {
    setHoveredCell(null);
  };

  const getPreviewPlacements = () => {
    if (!isEnabled) return [];
    if (stroke) return getPlacements(stroke);
    if (hoveredCell) return getPlacements({ start: hoveredCell, end: hoveredCell, axis: null });
    return [];
  };

  const gridHandlers = {
    onPointerDown: handlePointerDown,
    onPointerMove: handlePointerMove,
    onPointerUp: handlePointerUp,
    onPointerCancel: cancelPlacement,
    onPointerLeave: handlePointerLeave,
  };

  return { previewPlacements: getPreviewPlacements(), isStroking: stroke !== null, cancelPlacement, gridHandlers: isEnabled ? gridHandlers : undefined };
}

export default useTableTapPlacement;
