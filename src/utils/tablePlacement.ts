import { Table, TablePosition } from '@@types/index';
import { TABLE_EDIT_CELL_PX, TABLE_GRID_GAP_PX, TABLE_GRID_PADDING_PX, TABLE_GRID_SIZE } from '@constants/layout';

export const TABLE_PLACEMENT_MODE = {
  TAP: 'TAP',
  DRAG: 'DRAG',
} as const;

export type TablePlacementMode = typeof TABLE_PLACEMENT_MODE[keyof typeof TABLE_PLACEMENT_MODE];

export const TABLE_PLACEMENT_MODE_LABEL: Record<TablePlacementMode, string> = {
  [TABLE_PLACEMENT_MODE.TAP]: '눌러서 놓기',
  [TABLE_PLACEMENT_MODE.DRAG]: '끌어서 놓기',
};

export interface TablePlacement {
  table: Table;
  position: TablePosition;
}

type StrokeAxis = 'x' | 'y';

export interface PlacementStroke {
  start: TablePosition;
  end: TablePosition;
  axis: StrokeAxis | null;
}

const LAST_CELL_INDEX = TABLE_GRID_SIZE - 1;
const HALF_GAP_PX = TABLE_GRID_GAP_PX / 2;
export const TABLE_EDIT_STEP_PX = TABLE_EDIT_CELL_PX + TABLE_GRID_GAP_PX;

export function isSamePosition(a: TablePosition | null, b: TablePosition | null) {
  if (a === null || b === null) return a === b;
  return a.x === b.x && a.y === b.y;
}

export function toCellKey({ x, y }: TablePosition) {
  return `${x}-${y}`;
}

// 칸 사이 간격은 양쪽 칸이 반씩 나눠 가진다. 그래야 간격을 눌러도 헛누르지 않는다
function getCellIndex(offsetPx: number) {
  return Math.floor((offsetPx - TABLE_GRID_PADDING_PX + HALF_GAP_PX) / TABLE_EDIT_STEP_PX);
}

function clampCellIndex(index: number) {
  return Math.min(Math.max(index, 0), LAST_CELL_INDEX);
}

export function getNearestCell(gridRect: DOMRect, clientX: number, clientY: number): TablePosition {
  return {
    x: clampCellIndex(getCellIndex(clientX - gridRect.left)),
    y: clampCellIndex(getCellIndex(clientY - gridRect.top)),
  };
}

export function getCellAt(gridRect: DOMRect, clientX: number, clientY: number): TablePosition | null {
  const cell = { x: getCellIndex(clientX - gridRect.left), y: getCellIndex(clientY - gridRect.top) };
  return isSamePosition(cell, getNearestCell(gridRect, clientX, clientY)) ? cell : null;
}

function getStrokeAxis(start: TablePosition, cell: TablePosition): StrokeAxis {
  return Math.abs(cell.x - start.x) >= Math.abs(cell.y - start.y) ? 'x' : 'y';
}

/** 처음 벗어난 방향으로 줄을 정하고, 시작 칸으로 돌아오기 전까지는 손이 옆줄로 나가도 그 줄만 늘린다 */
export function extendStroke(stroke: PlacementStroke, cell: TablePosition): PlacementStroke {
  const { start } = stroke;
  if (isSamePosition(start, cell)) return { start, end: start, axis: null };

  const axis = stroke.axis ?? getStrokeAxis(start, cell);
  const end = { ...start, [axis]: cell[axis] };

  if (axis === stroke.axis && isSamePosition(end, stroke.end)) return stroke;
  return { start, end, axis };
}

function getStrokeCells({ start, end }: PlacementStroke): TablePosition[] {
  const stepX = Math.sign(end.x - start.x);
  const stepY = Math.sign(end.y - start.y);
  const length = Math.max(Math.abs(end.x - start.x), Math.abs(end.y - start.y)) + 1;

  return Array.from({ length }, (_, index) => ({ x: start.x + stepX * index, y: start.y + stepY * index }));
}

/** 이미 놓인 칸은 건너뛰고, 남은 번호가 모자라면 남은 만큼만 놓는다 */
export function getStrokePlacements(stroke: PlacementStroke, queue: Table[], isOccupied: (position: TablePosition) => boolean): TablePlacement[] {
  return getStrokeCells(stroke)
    .filter((position) => !isOccupied(position))
    .slice(0, queue.length)
    .map((position, index) => ({ table: queue[index], position }));
}

/** 다음 번호부터 차례로 놓고, 끝 번호까지 가면 앞에 남은 번호로 돌아온다 */
export function getPlacementQueue(unplacedTables: Table[], nextTableNumber: number): Table[] {
  const following = unplacedTables.filter((table) => table.tableNumber >= nextTableNumber);
  const skipped = unplacedTables.filter((table) => table.tableNumber < nextTableNumber);

  return [...following, ...skipped];
}
