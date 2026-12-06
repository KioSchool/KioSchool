import { useNavigate, useParams } from 'react-router-dom';
import { useAtomValue } from 'jotai';
import { OnboardingPractice, Table } from '@@types/index';
import NewCommonButton from '@components/common/button/NewCommonButton';
import useOnboardingPractice from '@hooks/admin/useOnboardingPractice';
import { adminTablesAtom } from '@jotai/admin/atoms';
import { adminPracticeBusyAtom } from '@jotai/admin/onboardingAtoms';
import { PRACTICE_STEP, PRACTICE_STEP_COUNT, getPracticePagePath, getPracticeTable } from '@utils/onboardingPractice';
import OnboardingHintBanner from './OnboardingHintBanner';
import { PRACTICE_IN_USE_DESCRIPTION, PRACTICE_PAGE_MOVE_LABEL, PracticePage, PracticeStepCopy } from './onboardingData';

function getPracticeDescription(copy: PracticeStepCopy, practice: OnboardingPractice, step: number, tables: Table[]) {
  const tableSessionId = getPracticeTable(tables)?.orderSession?.id;
  const isTableInUse = step === PRACTICE_STEP.START && tableSessionId !== undefined && tableSessionId === practice.inUseSessionId;

  if (isTableInUse) return PRACTICE_IN_USE_DESCRIPTION;

  return copy.description;
}

interface PracticeStepHintProps {
  page: PracticePage;
  width?: string;
}

function PracticeStepHint({ page, width }: PracticeStepHintProps) {
  const { workspaceId = '' } = useParams<{ workspaceId: string }>();
  const navigate = useNavigate();
  const tables = useAtomValue(adminTablesAtom);
  const isBusy = useAtomValue(adminPracticeBusyAtom);
  const { practice, practiceStep, practiceSteps, handleQuitPractice } = useOnboardingPractice(workspaceId);
  const copy = practiceSteps[practiceStep - 1];

  if (!practice || !copy) return null;

  const actions = [
    <NewCommonButton key="quit" type="button" size="xs" color="blue_gray" disabled={isBusy} onClick={handleQuitPractice}>
      연습 그만두기
    </NewCommonButton>,
  ];

  if (copy.page !== page) {
    actions.push(
      <NewCommonButton key="move" type="button" size="xs" onClick={() => navigate(getPracticePagePath(copy.page, workspaceId))}>
        {PRACTICE_PAGE_MOVE_LABEL[copy.page]}
      </NewCommonButton>,
    );
  }

  return (
    <OnboardingHintBanner
      title={`개점 연습 ${practiceStep}/${PRACTICE_STEP_COUNT} · ${copy.title}`}
      description={getPracticeDescription(copy, practice, practiceStep, tables)}
      width={width}
      action={actions}
    />
  );
}

export default PracticeStepHint;
