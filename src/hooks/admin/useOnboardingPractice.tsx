import { useNavigate } from 'react-router-dom';
import { useAtomValue, useSetAtom } from 'jotai';
import { match } from 'ts-pattern';
import { PRACTICE_TABLE_NUMBER } from '@components/admin/workspace/onboarding/onboardingData';
import { GA_EVENT } from '@constants/analytics';
import { getAdminWorkspacePath } from '@constants/routes';
import useAdminOrder from '@hooks/admin/useAdminOrder';
import useAdminTable from '@hooks/admin/useAdminTable';
import useOnboardingProgress from '@hooks/admin/useOnboardingProgress';
import { dismissPayUndoToast } from '@hooks/admin/usePayOrderWithUndo';
import { adminWorkspaceAtom } from '@jotai/admin/atoms';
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
  getRunningPracticeStep,
  isPracticeSessionOf,
} from '@utils/onboardingPractice';

const PRACTICE_CANCEL_FAILED = 'PRACTICE_CANCEL_FAILED';

// 연습 주문 취소 실패는 주문마다 이미 알렸으므로 같은 실패를 한 번 더 띄우지 않는다
function isPracticeCancelFailure(error: unknown) {
  return error instanceof Error && error.message === PRACTICE_CANCEL_FAILED;
}

function useOnboardingPractice(workspaceId: string | undefined) {
  const navigate = useNavigate();
  const workspace = useAtomValue(adminWorkspaceAtom);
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
    updatePractice({ step, sessionId, pendingSessionId: null, updatedAt: Date.now() });
    trackPractice(String(step));
  };

  // 결제 확인 되돌리기가 남아 있으면 취소한 연습 주문이 '주문 완료'로 되살아난다
  const cancelLiveOrders = async (sessionId: number) => {
    dismissPayUndoToast();
    const response = await fetchOrderSession(sessionId, { skipGlobalLoading: true });
    const liveOrders = getLiveOrders(response.data);
    const results = await Promise.all(liveOrders.map((order) => cancelPracticeOrder(order.id)));
    // 취소 안 된 주문이 남으면 서버가 무효 종료를 무시해 연습 주문이 매출에 들어가므로, 세션을 끝내기 전에 멈춘다
    if (results.includes(false)) throw new Error(PRACTICE_CANCEL_FAILED);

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
      return true;
    } catch (error) {
      if (!isPracticeCancelFailure(error)) notifyActionFailure(error, failureMessage);
      return false;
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

    startPractice();
    trackPractice(String(PRACTICE_STEP.START));
    navigate(path);
  };

  // 진행 중에 건너뛰면 결제된 연습 주문이 1번 테이블에 남아, 나중에 평소처럼 사용 종료할 때 매출에 들어간다
  const handleSkipPractice = () => {
    const sessionId = practice?.sessionId;

    runBusy(async () => {
      if (practiceStep > 0 && sessionId) {
        await cancelLiveOrders(sessionId);
        await finishTableSession(sessionId, PRACTICE_TABLE_NUMBER, true);
      }

      skipPractice();
      trackPractice(PRACTICE_RESULT.SKIP);
    }, '연습을 건너뛰지 못했습니다. 잠시 후 다시 시도해 주세요.');
  };

  const isPracticeSession = (sessionId: number | undefined) => isPracticeSessionOf(practice, sessionId);

  // 사용 종료·계산 완료를 가로채 연습 주문부터 취소하고 세션을 무효로 끝낸다. 먼저 끝내면 세션 합계와 주문 타임라인에 연습 주문이 남는다.
  const endPracticeSession = (refetchTables: () => Promise<unknown>) => {
    const sessionId = practice?.sessionId;
    if (!practice || !sessionId) return;

    runBusy(async () => {
      const handledOrderCount = await cancelLiveOrders(sessionId);
      await finishTableSession(sessionId, PRACTICE_TABLE_NUMBER, true);
      // 목록을 다시 받기 전에 busy를 풀면 tracker가 끝난 세션이 남은 목록으로 다시 판정한다
      await refetchTables().catch(() => undefined);

      if (practice.step >= PRACTICE_STEP.PAY) {
        completePractice(handledOrderCount);
        return;
      }

      moveToStep(PRACTICE_STEP.START, null);
    }, '연습 테이블 사용을 종료하지 못했습니다. 잠시 후 다시 시도해 주세요.');
  };

  const quitPractice = () => {
    const sessionId = practice?.sessionId;
    if (practiceStep === 0) return Promise.resolve(true);

    return runBusy(async () => {
      if (sessionId) {
        await cancelLiveOrders(sessionId);
        await finishTableSession(sessionId, PRACTICE_TABLE_NUMBER, true);
      }

      trackPractice(PRACTICE_RESULT.QUIT);
      clearPractice();
    }, '연습을 그만두지 못했습니다. 잠시 후 다시 시도해 주세요.');
  };

  const handleQuitPractice = () => {
    quitPractice().then((isQuit) => {
      if (isQuit) navigate(getAdminWorkspacePath(practiceWorkspaceId));
    });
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
        // 이 기기에서 한 조작이 아니므로 진행 시각을 그대로 둔다. 오래 멈춘 연습이 축제 날 다시 1단계로 살아나지 않게 한다.
        updatePractice({ step: PRACTICE_STEP.START, sessionId: null, pendingSessionId: null });
        trackPractice(String(PRACTICE_STEP.START));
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
    handleStartPractice,
    handleSkipPractice,
    quitPractice,
    handleQuitPractice,
    endPracticeSession,
    applyEvaluation,
  };
}

export default useOnboardingPractice;
