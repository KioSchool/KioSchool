import { useState } from 'react';
import styled from '@emotion/styled';
import { useAtomValue } from 'jotai';
import { Color } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import { TABLE_VIEW_HEIGHT_PX } from '@constants/layout';
import { adminWorkspaceAtom, TableView } from '@jotai/admin/atoms';
import { useTableSession } from '@hooks/admin/useTableSession';
import useOnboardingPractice from '@hooks/admin/useOnboardingPractice';
import useOnboardingProgress from '@hooks/admin/useOnboardingProgress';
import useConfirm from '@hooks/useConfirm';
import TableBillModal from '@components/admin/order/table-manage/bill/TableBillModal';
import { getTableStatus } from '@utils/tableStatus';
import { formatCurrency } from '@utils/formatNumber';
import { getBillOrders, getOrdersTotal } from '@utils/tableBill';
import { PRACTICE_STEP } from '@utils/onboardingPractice';
import { PRACTICE_TABLE_NUMBER } from '@components/admin/workspace/onboarding/onboardingData';
import { Order, Table } from '@@types/index';
import TableDetailHeader from './TableDetailHeader';
import TableUsageSummary from './TableUsageSummary';
import TableSessionStepper from './TableSessionStepper';
import TableOrderCardList from './TableOrderCardList';
import TableInactivePanel from './TableInactivePanel';
import TableDetailFooter from './TableDetailFooter';

const FALLBACK_SESSION_LIMIT_MINUTES = 60;

const Panel = styled.div`
  width: 100%;
  height: ${TABLE_VIEW_HEIGHT_PX}px;
  box-sizing: border-box;
  border: 1px solid ${Color.BORDER_GREY};
  border-radius: 16px;
  overflow: hidden;
  background-color: ${Color.WHITE};
  ${colFlex()};
`;

const ScrollBody = styled.div`
  width: 100%;
  flex: 1;
  min-height: 0;
  box-sizing: border-box;
  padding: 16px;
  gap: 14px;
  overflow-y: auto;
  ${colFlex()};
`;

const Divider = styled.div`
  width: 100%;
  height: 1px;
  flex-shrink: 0;
  background-color: ${Color.BORDER_GREY};
`;

const Wrapper = styled.div`
  display: contents;
`;

function getStepperMinutes({
  isDisabled,
  settingMinutes,
  selectedMinutes,
}: {
  isDisabled: boolean;
  settingMinutes: number | undefined;
  selectedMinutes: number;
}): number {
  if (!isDisabled) return selectedMinutes;

  return settingMinutes ?? FALLBACK_SESSION_LIMIT_MINUTES;
}

interface TableDetailPanelProps {
  workspaceId: string | undefined;
  workspaceName: string;
  table: Table;
  orders: Order[];
  refetchTable: () => Promise<unknown>;
  /** 세션 조작을 어느 뷰에서 했는지 집계하기 위한 값. 페이지에서 파생한 실제 뷰를 그대로 받는다. */
  viewMode: TableView;
}

function TableDetailPanel({ workspaceId, workspaceName, table, orders, refetchTable, viewMode }: TableDetailPanelProps) {
  const status = getTableStatus(table);
  const session = table.orderSession;
  const workspace = useAtomValue(adminWorkspaceAtom);
  const setting = workspace?.workspaceSetting;
  const [isBillOpen, setIsBillOpen] = useState(false);
  const [isSettling, setIsSettling] = useState(false);
  const billOrders = session ? getBillOrders(orders, session.id) : [];
  const hasBill = billOrders.length > 0;
  const { practiceStep, isPracticeSession, endPracticeSession } = useOnboardingPractice(workspaceId);
  const { markPracticeSessionStarted } = useOnboardingProgress();
  const isPracticeTable = practiceStep > 0 && table.tableNumber === PRACTICE_TABLE_NUMBER;
  const isPracticeSessionOpen = isPracticeSession(session?.id);
  const isPracticeEndStep = isPracticeTable && practiceStep === PRACTICE_STEP.END;
  const practiceHighlight = {
    qr: isPracticeSessionOpen && practiceStep === PRACTICE_STEP.ORDER,
    start: isPracticeTable && !session && practiceStep === PRACTICE_STEP.START,
    end: (isPracticeTable && Boolean(session) && practiceStep === PRACTICE_STEP.START) || (isPracticeEndStep && !hasBill),
    bill: isPracticeEndStep && hasBill,
  };

  const {
    selectedTimeLimit,
    setTimeLimit,
    handleIncrement,
    handleDecrement,
    handleDecreaseTime,
    handleIncreaseTime,
    endSession,
    handleEndSession,
    handleStartSession,
    EndSessionConfirmModal,
    EmptySessionConfirmModal,
  } = useTableSession({
    workspaceId,
    currentExpectedEndAt: session?.expectedEndAt,
    orderSessionId: session?.id,
    tableNumber: table.tableNumber,
    refetchTable,
    viewMode,
    onSessionStarted: markPracticeSessionStarted,
  });

  const { ConfirmModal: EndWithBillConfirmModal, confirm: confirmEndWithBill } = useConfirm({
    title: '사용을 종료할까요?',
    description: `이 테이블 주문은 ${formatCurrency(getOrdersTotal(billOrders))}이에요. 다시 사용을 시작할 때까지 주문을 받지 않아요.`,
    okText: '사용 종료',
    cancelText: '취소',
  });

  const handleEnd = async () => {
    if (isPracticeSessionOpen) {
      endPracticeSession(refetchTable);
      return;
    }

    if (!hasBill) {
      handleEndSession();
      return;
    }

    const confirmed = await confirmEndWithBill();
    if (confirmed) endSession();
  };

  const handleSettle = async () => {
    if (isPracticeSessionOpen) {
      setIsBillOpen(false);
      endPracticeSession(refetchTable);
      return;
    }

    setIsSettling(true);
    await endSession(() => setIsBillOpen(false));
    setIsSettling(false);
  };

  const isStepperDisabled = !session || !setting?.useOrderSessionTimeLimit;
  const stepperMinutes = getStepperMinutes({
    isDisabled: isStepperDisabled,
    settingMinutes: setting?.orderSessionTimeLimitMinutes,
    selectedMinutes: Number(selectedTimeLimit),
  });

  return (
    <Wrapper>
      <Panel>
        <ScrollBody>
          <TableDetailHeader table={table} status={status} workspaceId={workspaceId} workspaceName={workspaceName} highlightQr={practiceHighlight.qr} />
          {session ? (
            <>
              <TableUsageSummary session={session} status={status} />
              <TableSessionStepper
                minutes={stepperMinutes}
                onChangeMinutes={setTimeLimit}
                onIncrementMinutes={handleIncrement}
                onDecrementMinutes={handleDecrement}
                onDecreaseTime={handleDecreaseTime}
                onIncreaseTime={handleIncreaseTime}
                disabled={isStepperDisabled}
              />
              <Divider />
              <TableOrderCardList orders={orders} />
            </>
          ) : (
            <TableInactivePanel />
          )}
        </ScrollBody>
        <TableDetailFooter
          hasSession={Boolean(session)}
          hasBill={hasBill}
          onStart={handleStartSession}
          onEnd={handleEnd}
          onOpenBill={() => setIsBillOpen(true)}
          highlightStart={practiceHighlight.start}
          highlightEnd={practiceHighlight.end}
          highlightBill={practiceHighlight.bill}
        />
      </Panel>
      <EndSessionConfirmModal />
      <EmptySessionConfirmModal />
      <EndWithBillConfirmModal />
      {isBillOpen && workspaceId && session && (
        <TableBillModal
          workspaceId={workspaceId}
          tableNumber={table.tableNumber}
          session={session}
          orders={orders}
          onClose={() => setIsBillOpen(false)}
          onSettle={handleSettle}
          isSettling={isSettling}
          highlightSettle={isPracticeSessionOpen}
        />
      )}
    </Wrapper>
  );
}

export default TableDetailPanel;
