import { useNavigate } from 'react-router-dom';
import { useAtomValue, useSetAtom } from 'jotai';
import { toast } from 'react-toastify';
import { match } from 'ts-pattern';
import { OnboardingPractice } from '@@types/index';
import { PRACTICE_OTHER_ORDER_NOTICE, PRACTICE_TABLE_NUMBER } from '@components/admin/workspace/onboarding/onboardingData';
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
  getPracticePagePath,
  getPracticeSteps,
  getRunningPracticeStep,
  isPracticeSessionOf,
  splitLiveOrders,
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

  const moveToStep = (step: number, sessionId: number, orderIds: number[]) => {
    updatePractice({
      step,
      sessionId,
      orderIds,
      pendingSessionId: null,
      // 단계가 뒤로 가는 건 다른 기기에서 연습 주문을 취소해도 생기므로, 앞으로 갔을 때만 이 기기에서 진행한 것으로 본다
      ...(step > practiceStep && { updatedAt: Date.now() }),
    });
    trackPractice(String(step));
  };

  const restartPractice = (updatedAt: number) => {
    updatePractice({ step: PRACTICE_STEP.START, sessionId: null, orderIds: [], pendingSessionId: null, updatedAt });
    trackPractice(String(PRACTICE_STEP.START));
  };

  const cancelPracticeOrders = async (currentPractice: OnboardingPractice, sessionId: number) => {
    // 결제 확인 되돌리기가 남아 있으면 취소한 연습 주문이 '주문 완료'로 되살아난다
    dismissPayUndoToast();
    const response = await fetchOrderSession(sessionId, { skipGlobalLoading: true });
    const { practiceOrders, otherOrders } = splitLiveOrders(currentPractice, response.data);
    const results = await Promise.all(practiceOrders.map((order) => cancelPracticeOrder(order.id)));
    // 취소 안 된 주문이 남으면 서버가 무효 종료를 무시해 연습 주문이 매출에 들어가므로, 세션을 끝내기 전에 멈춘다
    if (results.includes(false)) throw new Error(PRACTICE_CANCEL_FAILED);

    return { handledOrderCount: practiceOrders.length, otherOrders };
  };

  // 연습 주문부터 취소하고 세션을 무효로 끝낸다. 먼저 끝내면 세션 합계와 주문 타임라인에 연습 주문이 남는다.
  const closePracticeSession = async (currentPractice: OnboardingPractice, sessionId: number) => {
    const { handledOrderCount, otherOrders } = await cancelPracticeOrders(currentPractice, sessionId);

    // 손님이 쓰는 테이블을 확인 창 없이 종료하지 않도록, 다른 주문이 있으면 평소처럼 직접 종료하게 남겨 둔다
    if (otherOrders.length > 0) {
      const isStillInUse = otherOrders.some((order) => !order.orderSession?.endAt);
      if (isStillInUse) toast.info(PRACTICE_OTHER_ORDER_NOTICE, { toastId: PRACTICE_OTHER_ORDER_NOTICE });
      return handledOrderCount;
    }

    await finishTableSession(sessionId, PRACTICE_TABLE_NUMBER, true);
    return handledOrderCount;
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

    return runBusy(async () => {
      if (practice && practiceStep > 0 && sessionId) await closePracticeSession(practice, sessionId);

      skipPractice();
      trackPractice(PRACTICE_RESULT.SKIP);
    }, '연습을 건너뛰지 못했습니다. 잠시 후 다시 시도해 주세요.');
  };

  const isPracticeSession = (sessionId: number | undefined) => isPracticeSessionOf(practice, sessionId);

  // 연습 세션의 사용 종료·계산 완료는 평소 종료 대신 여기로 온다
  const endPracticeSession = (refetchTables: () => Promise<unknown>) => {
    const sessionId = practice?.sessionId;
    if (!practice || !sessionId) return;

    runBusy(async () => {
      const handledOrderCount = await closePracticeSession(practice, sessionId);
      // 목록을 다시 받기 전에 busy를 풀면 tracker가 끝난 세션이 남은 목록으로 다시 판정한다
      await refetchTables().catch(() => undefined);

      if (practice.step >= PRACTICE_STEP.PAY) {
        completePractice(handledOrderCount);
        return;
      }

      restartPractice(Date.now());
    }, '연습 테이블 사용을 종료하지 못했습니다. 잠시 후 다시 시도해 주세요.');
  };

  const quitPractice = () => {
    const sessionId = practice?.sessionId;
    if (practiceStep === 0) return Promise.resolve(true);

    return runBusy(async () => {
      if (practice && sessionId) await closePracticeSession(practice, sessionId);

      trackPractice(PRACTICE_RESULT.QUIT);
      clearPractice();
    }, '연습을 그만두지 못했습니다. 잠시 후 다시 시도해 주세요.');
  };

  const handleQuitPractice = async () => {
    const isQuit = await quitPractice();
    if (isQuit) navigate(getAdminWorkspacePath(practiceWorkspaceId));
  };

  const applyEvaluation = (currentPractice: OnboardingPractice, evaluation: PracticeEvaluation) => {
    match(evaluation)
      .with({ type: PRACTICE_EVALUATION.STEP }, ({ step, sessionId, orderIds }) => moveToStep(step, sessionId, orderIds))
      .with({ type: PRACTICE_EVALUATION.FINISH }, ({ sessionId }) => {
        runBusy(async () => {
          const { handledOrderCount } = await cancelPracticeOrders(currentPractice, sessionId);
          completePractice(handledOrderCount);
        }, '연습 주문을 취소하지 못했습니다. 실시간 주문 조회에서 주문을 눌러 취소해 주세요.');
      })
      // 이 기기에서 한 조작이 아니므로 진행 시각을 그대로 둔다. 오래 멈춘 연습이 축제 날 다시 1단계로 살아나지 않게 한다.
      .with({ type: PRACTICE_EVALUATION.RESTART }, () => restartPractice(currentPractice.updatedAt))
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
