import { useParams } from 'react-router-dom';
import { useAtom, useAtomValue } from 'jotai';
import { defaultOnboardingLocalProgress } from '@@types/defaultValues';
import { OnboardingLocalProgress, OnboardingPractice, PRACTICE_STATUS } from '@@types/index';
import { adminWorkspaceAtom } from '@jotai/admin/atoms';
import { adminOnboardingProgressAtom } from '@jotai/admin/onboardingAtoms';
import { PRACTICE_STEP } from '@utils/onboardingPractice';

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

  const startPractice = (inUseSessionId: number | null) => {
    updateProgress(() => ({
      deferred: false,
      practice: { status: PRACTICE_STATUS.RUNNING, step: PRACTICE_STEP.START, sessionId: null, inUseSessionId, handledOrderCount: 0 },
    }));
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
    updatePractice,
    finishPractice: (handledOrderCount: number) => updatePractice({ status: PRACTICE_STATUS.DONE, handledOrderCount }),
    skipPractice: () =>
      updateProgress(() => ({ practice: { status: PRACTICE_STATUS.SKIPPED, step: 0, sessionId: null, inUseSessionId: null, handledOrderCount: 0 } })),
    clearPractice: () => updateProgress(() => ({ practice: null })),
  };
}

export default useOnboardingProgress;
