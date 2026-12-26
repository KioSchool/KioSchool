import { useMemo, useState } from 'react';
import { Table, TablePosition } from '@@types/index';
import { TablePositionUpdate } from '@hooks/admin/useAdminTableLayout';
import { isSamePosition, TablePlacement, TablePlacementMode } from '@utils/tablePlacement';

interface LayoutDraft {
  positions: Map<number, TablePosition | null>;
  nextTableNumber: number;
  modeBeforeReset?: TablePlacementMode;
}

const FIRST_TABLE_NUMBER = 1;
const INITIAL_DRAFT: LayoutDraft = { positions: new Map(), nextTableNumber: FIRST_TABLE_NUMBER };

function useTableLayoutDraft(tables: Table[]) {
  const [history, setHistory] = useState<LayoutDraft[]>([INITIAL_DRAFT]);
  const { positions, nextTableNumber, modeBeforeReset } = history[history.length - 1];

  const positionOf = (table: Table) => {
    if (positions.has(table.id)) return positions.get(table.id)!;
    return table.position ?? null;
  };

  const pushDraft = (draft: LayoutDraft) => {
    setHistory((previous) => [...previous, draft]);
  };

  const move = (table: Table, position: TablePosition | null) => {
    if (isSamePosition(positionOf(table), position)) return;
    pushDraft({ positions: new Map(positions).set(table.id, position), nextTableNumber });
  };

  const placeInOrder = (placements: TablePlacement[]) => {
    if (placements.length === 0) return;

    const nextPositions = new Map(positions);
    placements.forEach(({ table, position }) => nextPositions.set(table.id, position));
    pushDraft({ positions: nextPositions, nextTableNumber: placements[placements.length - 1].table.tableNumber + 1 });
  };

  const resetAll = (currentMode: TablePlacementMode) => {
    pushDraft({ positions: new Map(tables.map((table) => [table.id, null])), nextTableNumber: FIRST_TABLE_NUMBER, modeBeforeReset: currentMode });
  };

  const undo = () => {
    setHistory((previous) => (previous.length > 1 ? previous.slice(0, -1) : previous));
  };

  // 번호를 고른 것은 놓은 것이 아니므로 되돌리기 기록을 늘리지 않는다
  const selectNextTable = (tableNumber: number) => {
    setHistory((previous) => [...previous.slice(0, -1), { ...previous[previous.length - 1], nextTableNumber: tableNumber }]);
  };

  // 옮겼다가 원래 자리로 되돌린 항목은 draft에 남아 있지만 서버와 같으므로 보내지 않는다.
  const changes: TablePositionUpdate[] = useMemo(() => {
    const result: TablePositionUpdate[] = [];

    positions.forEach((position, tableId) => {
      const table = tables.find((item) => item.id === tableId);
      if (!table) return;
      if (isSamePosition(table.position ?? null, position)) return;

      result.push({ tableId, position });
    });

    return result;
  }, [positions, tables]);

  return {
    positionOf,
    move,
    placeInOrder,
    resetAll,
    undo,
    canUndo: history.length > 1,
    modeBeforeReset,
    nextTableNumber,
    selectNextTable,
    changes,
    isDirty: changes.length > 0,
  };
}

export default useTableLayoutDraft;
