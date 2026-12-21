import { useParams } from 'react-router-dom';
import { useAtom, useAtomValue } from 'jotai';
import { defaultOnboardingLocalProgress } from '@@types/defaultValues';
import { OnboardingLocalProgress, OnboardingPractice, PRACTICE_STATUS } from '@@types/index';
import { adminWorkspaceAtom } from '@jotai/admin/atoms';
import { PRACTICE_TABLE_NUMBER } from '@components/admin/workspace/onboarding/onboardingData';
import { adminOnboardingProgressAtom } from '@jotai/admin/onboardingAtoms';
import { PRACTICE_STEP, getRunningPracticeStep } from '@utils/onboardingPractice';

type ProgressUpdater = (current: OnboardingLocalProgress) => Partial<OnboardingLocalProgress>;

function useOnboardingProgress() {
  const { workspaceId } = useParams<{ workspaceId: string }>();
  const workspace = useAtomValue(adminWorkspaceAtom);
  const [progressMap, setProgressMap] = useAtom(adminOnboardingProgressAtom);
  const key = workspaceId ?? String(workspace.id);
  const progress: OnboardingLocalProgress = { ...defaultOnboardingLocalProgress, ...progressMap[key] };

  const updateProgress = (updater: ProgressUpdater) => {
    setProgressMap((prev) => {
      const current = { ...defaultOnboardingLocalProgress, ...prev[key] };

      return { ...prev, [key]: { ...current, ...updater(current) } };
    });
  };

  const updatePractice = (patch: Partial<OnboardingPractice>) => {
    updateProgress((current) => {
      if (!current.practice) return {};

      return { practice: { ...current.practice, ...patch } };
    });
  };

  const startPractice = () => {
    updateProgress(() => ({
      deferred: false,
      practice: {
        status: PRACTICE_STATUS.RUNNING,
        step: PRACTICE_STEP.START,
        sessionId: null,
        pendingSessionId: null,
        orderIds: [],
        handledOrderCount: 0,
        updatedAt: Date.now(),
      },
    }));
  };

  const markPracticeSessionStarted = (tableNumber: number, sessionId: number) => {
    if (tableNumber !== PRACTICE_TABLE_NUMBER || getRunningPracticeStep(progress.practice) !== PRACTICE_STEP.START) return;

    updatePractice({ pendingSessionId: sessionId, updatedAt: Date.now() });
  };

  const markStepsReported = (steps: string[]) => {
    updateProgress((current) => ({ reportedSteps: Array.from(new Set([...current.reportedSteps, ...steps])) }));
  };

  return {
    progress,
    markPaymentSaved: () => updateProgress(() => ({ paymentSaved: true })),
    markQrDownloaded: () => updateProgress(() => ({ qrDownloaded: true })),
    deferOnboarding: () => updateProgress(() => ({ deferred: true })),
    resumeOnboarding: () => updateProgress(() => ({ deferred: false })),
    markStepsReported,
    startPractice,
    markPracticeSessionStarted,
    updatePractice,
    finishPractice: (handledOrderCount: number) => updatePractice({ status: PRACTICE_STATUS.DONE, handledOrderCount }),
    skipPractice: () =>
      updateProgress(() => ({
        practice: {
          status: PRACTICE_STATUS.SKIPPED,
          step: 0,
          sessionId: null,
          pendingSessionId: null,
          orderIds: [],
          handledOrderCount: 0,
          updatedAt: Date.now(),
        },
      })),
    clearPractice: () => updateProgress(() => ({ practice: null })),
  };
}

export default useOnboardingProgress;
