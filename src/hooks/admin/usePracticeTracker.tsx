import { useEffect, useState } from 'react';
import { useAtomValue } from 'jotai';
import { Order } from '@@types/index';
import useAdminOrder from '@hooks/admin/useAdminOrder';
import useOnboardingPractice from '@hooks/admin/useOnboardingPractice';
import useVisiblePolling from '@hooks/common/useVisiblePolling';
import { adminOrdersAtom, adminTablesAtom } from '@jotai/admin/atoms';
import { adminPracticeBusyAtom } from '@jotai/admin/onboardingAtoms';
import { evaluatePractice, getPracticeTableSession } from '@utils/onboardingPractice';

const PRACTICE_POLL_INTERVAL_MS = 3000;

interface SessionOrders {
  sessionId: number;
  orders: Order[];
}

function getSessionOrders(sessionOrders: SessionOrders | null, sessionId: number | null): Order[] | null {
  if (!sessionOrders || sessionOrders.sessionId !== sessionId) return null;

  return sessionOrders.orders;
}

function usePracticeTracker(workspaceId: string | undefined) {
  const tables = useAtomValue(adminTablesAtom);
  const realtimeOrders = useAtomValue(adminOrdersAtom);
  const isBusy = useAtomValue(adminPracticeBusyAtom);
  const { practice, practiceStep, applyEvaluation } = useOnboardingPractice(workspaceId);
  const { fetchOrderSession } = useAdminOrder(workspaceId);
  const [sessionOrders, setSessionOrders] = useState<SessionOrders | null>(null);
  const sessionId = practice?.sessionId ?? null;
  const isTrackingOrders = practiceStep > 0 && sessionId !== null;

  const fetchSessionOrders = () => {
    if (sessionId === null) return;

    fetchOrderSession(sessionId, { skipGlobalLoading: true })
      .then((response) => setSessionOrders({ sessionId, orders: response.data }))
      .catch(() => undefined);
  };

  useEffect(() => {
    if (isTrackingOrders) fetchSessionOrders();
  }, [isTrackingOrders, sessionId, realtimeOrders]);

  useVisiblePolling(fetchSessionOrders, PRACTICE_POLL_INTERVAL_MS, isTrackingOrders);

  useEffect(() => {
    if (!practice || practiceStep === 0 || isBusy) return;

    applyEvaluation(practice, evaluatePractice(practice, getPracticeTableSession(tables), getSessionOrders(sessionOrders, practice.sessionId)));
  }, [practiceStep, sessionId, tables, sessionOrders, isBusy]);
}

export default usePracticeTracker;
