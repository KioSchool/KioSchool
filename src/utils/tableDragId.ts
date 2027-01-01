import { TablePosition } from '@@types/index';

export function getTableDragId(tableId: number) {
  return `table-${tableId}`;
}

export function getCellDragId({ x, y }: TablePosition) {
  return `cell-${x}-${y}`;
}

export function parseTableDragId(id: string | number): number | null {
  const matched = String(id).match(/^table-(\d+)$/);
  return matched ? Number(matched[1]) : null;
}

export function parseCellDragId(id: string | number): TablePosition | null {
  const matched = String(id).match(/^cell-(\d+)-(\d+)$/);
  return matched ? { x: Number(matched[1]), y: Number(matched[2]) } : null;
}
