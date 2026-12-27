import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import styled from '@emotion/styled';
import { useAtomValue } from 'jotai';
import { OnboardingPractice, Table } from '@@types/index';
import NewCommonButton from '@components/common/button/NewCommonButton';
import useOnboardingPractice from '@hooks/admin/useOnboardingPractice';
import { adminTablesAtom } from '@jotai/admin/atoms';
import { adminPracticeBusyAtom } from '@jotai/admin/onboardingAtoms';
import { PRACTICE_STEP, PRACTICE_STEP_COUNT, getPracticePagePath, getPracticeTable } from '@utils/onboardingPractice';
import OnboardingHintBanner from './OnboardingHintBanner';
import { PRACTICE_IN_USE_DESCRIPTION, PRACTICE_PAGE_MOVE_LABEL, PracticePage, PracticeStepCopy } from './onboardingData';

// 공통 버튼 xs는 폭이 136px로 고정이라 '실시간 주문 조회로 이동'처럼 긴 이름이 두 줄로 깨진다
const HintButton = styled(NewCommonButton)`
  width: auto;
  white-space: nowrap;
`;

function getPracticeDescription(copy: PracticeStepCopy, practice: OnboardingPractice, step: number, tables: Table[]) {
  const tableSessionId = getPracticeTable(tables)?.orderSession?.id;
  const isTableInUse = step === PRACTICE_STEP.START && tableSessionId !== undefined && tableSessionId !== practice.pendingSessionId;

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
  const [isQuitting, setIsQuitting] = useState(false);
  const copy = practiceSteps[practiceStep - 1];

  if (!practice || !copy) return null;

  const quitPractice = async () => {
    setIsQuitting(true);
    await handleQuitPractice();
    setIsQuitting(false);
  };

  const actions = [
    <HintButton key="quit" type="button" size="xs" color="blue_gray" isLoading={isQuitting} disabled={isBusy} onClick={quitPractice}>
      연습 그만두기
    </HintButton>,
  ];

  if (copy.page !== page) {
    actions.push(
      <HintButton key="move" type="button" size="xs" onClick={() => navigate(getPracticePagePath(copy.page, workspaceId))}>
        {PRACTICE_PAGE_MOVE_LABEL[copy.page]}
      </HintButton>,
    );
  }

  return (
    <OnboardingHintBanner
      title={`운영 연습 ${practiceStep}/${PRACTICE_STEP_COUNT} · ${copy.title}`}
      description={getPracticeDescription(copy, practice, practiceStep, tables)}
      width={width}
      action={actions}
    />
  );
}

export default PracticeStepHint;
