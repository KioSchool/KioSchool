import { useAtomValue } from 'jotai';
import { Order } from '@@types/index';
import { adminOnboardingProgressAtom } from '@jotai/admin/onboardingAtoms';
import { isPracticeStepOrderOf } from '@utils/onboardingPractice';

// 주문 카드는 실시간 화면에 많이 떠 있어서, 테이블 목록까지 구독하는 useOnboardingPractice 대신 연습 진행 기록만 읽는다
function usePracticeStepOrder(workspaceId: string | undefined) {
  const progressMap = useAtomValue(adminOnboardingProgressAtom);
  const practice = (workspaceId && progressMap[workspaceId]?.practice) || null;

  return (order: Order, step: number) => isPracticeStepOrderOf(practice, order, step);
}

export default usePracticeStepOrder;
