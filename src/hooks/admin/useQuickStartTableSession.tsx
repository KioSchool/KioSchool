import { useState } from 'react';
import { GA_EVENT, TABLE_SESSION_ACTION } from '@constants/analytics';
import { TABLE_VIEW, TableView } from '@jotai/admin/atoms';
import { trackEvent } from '@utils/analytics';
import useAdminTable from './useAdminTable';

const QUICK_START_LOCATION: Record<TableView, string> = {
  [TABLE_VIEW.LIST]: 'list_row',
  [TABLE_VIEW.LAYOUT]: 'layout_card',
};

interface UseQuickStartTableSessionParams {
  workspaceId: string | undefined;
  viewMode: TableView;
  refetchTables: () => void;
  onSessionStarted?: (tableNumber: number, sessionId: number) => void;
}

function useQuickStartTableSession({ workspaceId, viewMode, refetchTables, onSessionStarted }: UseQuickStartTableSessionParams) {
  const { startTableSession } = useAdminTable(workspaceId);
  const [startingTableNumber, setStartingTableNumber] = useState<number | null>(null);

  const quickStartSession = (tableNumber: number) => {
    if (startingTableNumber !== null) return;

    setStartingTableNumber(tableNumber);

    startTableSession(tableNumber)
      .then((response) => {
        refetchTables();

        // startTableSession은 실패를 알린 뒤 undefined를 돌려준다. 다른 기기에서 이미 시작한 경우가 흔하므로 목록은 어느 쪽이든 새로 받는다.
        if (!response) return;

        onSessionStarted?.(tableNumber, response.data.id);
        trackEvent(GA_EVENT.TABLE_SESSION_ACTION, {
          session_action: TABLE_SESSION_ACTION.START,
          table_view_mode: viewMode,
          workspace_id: workspaceId,
          table_number: tableNumber,
          location: QUICK_START_LOCATION[viewMode],
        });
      })
      .finally(() => setStartingTableNumber(null));
  };

  return { quickStartSession, startingTableNumber };
}

export default useQuickStartTableSession;
