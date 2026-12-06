import { useNavigate } from 'react-router-dom';
import { useAtomValue, useSetAtom } from 'jotai';
import { match } from 'ts-pattern';
import { Order } from '@@types/index';
import { PRACTICE_TABLE_NUMBER } from '@components/admin/workspace/onboarding/onboardingData';
import { GA_EVENT } from '@constants/analytics';
import { getAdminWorkspacePath } from '@constants/routes';
import useAdminOrder from '@hooks/admin/useAdminOrder';
import useAdminTable from '@hooks/admin/useAdminTable';
import useOnboardingProgress from '@hooks/admin/useOnboardingProgress';
import { dismissPayUndoToast } from '@hooks/admin/usePayOrderWithUndo';
import { adminTablesAtom, adminWorkspaceAtom } from '@jotai/admin/atoms';
import { adminPracticeBusyAtom } from '@jotai/admin/onboardingAtoms';
import { notifyActionFailure } from '@utils/actionFailure';
import { trackEvent } from '@utils/analytics';
import {
  PRACTICE_EVALUATION,
  PRACTICE_RESULT,
  PRACTICE_STEP,
  PracticeEvaluation,
  getLiveOrders,
  getPracticePagePath,
  getPracticeSteps,
  getPracticeTable,
  getRunningPracticeStep,
} from '@utils/onboardingPractice';

function useOnboardingPractice(workspaceId: string | undefined) {
  const navigate = useNavigate();
  const workspace = useAtomValue(adminWorkspaceAtom);
  const tables = useAtomValue(adminTablesAtom);
  const setBusy = useSetAtom(adminPracticeBusyAtom);
  const { progress, startPractice, updatePractice, finishPractice, skipPractice, clearPractice } = useOnboardingProgress();
  const { fetchOrderSession, cancelPracticeOrder } = useAdminOrder(workspaceId);
  const { finishTableSession } = useAdminTable(workspaceId);

  const { practice } = progress;
  const practiceStep = getRunningPracticeStep(practice);
  const isPostpaid = Boolean(workspace.workspaceSetting?.usePostpaid);
  const practiceSteps = getPracticeSteps(isPostpaid);

  const practiceWorkspaceId = workspaceId ?? String(workspace.id);

  const trackPractice = (value: string) => {
    trackEvent(GA_EVENT.PRACTICE_STEP, { workspace_id: Number(practiceWorkspaceId), practice_step: value });
  };

  const moveToStep = (step: number, sessionId: number | null) => {
    updatePractice({ step, sessionId });
    trackPractice(String(step));
  };

  // 결제 확인 되돌리기가 남아 있으면 취소한 연습 주문이 '주문 완료'로 되살아난다
  const cancelLiveOrders = async (sessionId: number) => {
    dismissPayUndoToast();
    const response = await fetchOrderSession(sessionId, { skipGlobalLoading: true });
    const liveOrders = getLiveOrders(response.data);
    await Promise.all(liveOrders.map((order) => cancelPracticeOrder(order.id)));

    return liveOrders.length;
  };

  const completePractice = (handledOrderCount: number) => {
    finishPractice(handledOrderCount);
    trackPractice(PRACTICE_RESULT.DONE);
    navigate(getAdminWorkspacePath(practiceWorkspaceId));
  };

  const runBusy = async (task: () => Promise<void>, failureMessage: string) => {
    setBusy(true);
    try {
      await task();
    } catch (error) {
      notifyActionFailure(error, failureMessage);
    } finally {
      setBusy(false);
    }
  };

  const handleStartPractice = (path: string) => {
    const runningCopy = practiceSteps[practiceStep - 1];
    if (runningCopy) {
      navigate(getPracticePagePath(runningCopy.page, practiceWorkspaceId));
      return;
    }

    startPractice(getPracticeTable(tables)?.orderSession?.id ?? null);
    trackPractice(String(PRACTICE_STEP.START));
    navigate(path);
  };

  const handleSkipPractice = () => {
    skipPractice();
    trackPractice(PRACTICE_RESULT.SKIP);
  };

  const isPracticeSession = (sessionId: number | undefined) => practiceStep > 0 && sessionId !== undefined && practice?.sessionId === sessionId;

  const isPracticeStepOrder = (order: Order, step: number) => practiceStep === step && isPracticeSession(order.orderSession?.id);

  // 사용 종료·계산 완료를 가로채 연습 주문부터 취소하고 세션을 무효로 끝낸다. 먼저 끝내면 세션 합계와 주문 타임라인에 연습 주문이 남는다.
  const endPracticeSession = (refetchTables: () => void) => {
    const sessionId = practice?.sessionId;
    if (!practice || !sessionId) return;

    runBusy(async () => {
      const handledOrderCount = await cancelLiveOrders(sessionId);
      await finishTableSession(sessionId, PRACTICE_TABLE_NUMBER, true);
      refetchTables();

      if (practice.step >= PRACTICE_STEP.PAY) {
        completePractice(handledOrderCount);
        return;
      }

      moveToStep(PRACTICE_STEP.START, null);
    }, '연습 테이블 사용을 종료하지 못했습니다. 잠시 후 다시 시도해 주세요.');
  };

  const handleQuitPractice = () => {
    const sessionId = practice?.sessionId;

    runBusy(async () => {
      if (sessionId) {
        await cancelLiveOrders(sessionId);
        await finishTableSession(sessionId, PRACTICE_TABLE_NUMBER, true);
      }

      trackPractice(PRACTICE_RESULT.QUIT);
      clearPractice();
      navigate(getAdminWorkspacePath(practiceWorkspaceId));
    }, '연습을 그만두지 못했습니다. 잠시 후 다시 시도해 주세요.');
  };

  const applyEvaluation = (evaluation: PracticeEvaluation) => {
    match(evaluation)
      .with({ type: PRACTICE_EVALUATION.STEP }, ({ step, sessionId }) => moveToStep(step, sessionId))
      .with({ type: PRACTICE_EVALUATION.FINISH }, ({ sessionId }) => {
        runBusy(async () => {
          completePractice(await cancelLiveOrders(sessionId));
        }, '연습 주문을 취소하지 못했습니다. 실시간 주문 조회에서 주문을 눌러 취소해 주세요.');
      })
      .with({ type: PRACTICE_EVALUATION.RESTART }, ({ sessionId }) => {
        moveToStep(PRACTICE_STEP.START, null);
        cancelLiveOrders(sessionId).catch(() => undefined);
      })
      .otherwise(() => undefined);
  };

  return {
    practice,
    practiceStep,
    practiceSteps,
    isPostpaid,
    isPracticeSession,
    isPracticeStepOrder,
    handleStartPractice,
    handleSkipPractice,
    handleQuitPractice,
    endPracticeSession,
    applyEvaluation,
  };
}

export default useOnboardingPractice;
