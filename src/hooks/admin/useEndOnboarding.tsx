import { useRef } from 'react';
import { useAtomValue } from 'jotai';
import { OnboardingStep } from '@components/admin/workspace/onboarding/onboardingData';
import { GA_EVENT } from '@constants/analytics';
import useAdminWorkspace from '@hooks/admin/useAdminWorkspace';
import useOnboardingPractice from '@hooks/admin/useOnboardingPractice';
import useConfirm from '@hooks/useConfirm';
import { adminWorkspaceAtom } from '@jotai/admin/atoms';
import { trackEvent } from '@utils/analytics';

function useEndOnboarding(workspaceId: string | undefined, currentStep: OnboardingStep) {
  const workspace = useAtomValue(adminWorkspaceAtom);
  const { updateWorkspaceOnboarding } = useAdminWorkspace();
  const { quitPractice } = useOnboardingPractice(workspaceId);
  const isEndingRef = useRef(false);
  const { ConfirmModal: EndOnboardingConfirmModal, confirm: confirmEndOnboarding } = useConfirm({
    title: '오픈 준비를 끝낼까요?',
    description: '다른 운영진 화면에서도 오픈 준비가 사라지고, 다시 볼 수 없습니다.',
    okText: '오픈 준비 끝내기',
    cancelText: '취소',
  });

  const handleEndOnboarding = async () => {
    if (isEndingRef.current) return;

    const isConfirmed = await confirmEndOnboarding();
    if (!isConfirmed) return;

    isEndingRef.current = true;
    try {
      // 연습 세션이 남으면 나중에 평소처럼 사용 종료할 때 연습 주문이 매출에 들어간다
      const isPracticeQuit = await quitPractice();
      if (!isPracticeQuit) return;

      // 실패는 updateWorkspaceOnboarding이 이미 알린다
      await updateWorkspaceOnboarding(workspace.id, false)
        .then(() => trackEvent(GA_EVENT.ONBOARDING_COMPLETED, { workspace_id: workspace.id, completion_method: 'skip', step: currentStep }))
        .catch(() => undefined);
    } finally {
      isEndingRef.current = false;
    }
  };

  return { EndOnboardingConfirmModal, handleEndOnboarding };
}

export default useEndOnboarding;
