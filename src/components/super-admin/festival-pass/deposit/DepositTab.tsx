import styled from '@emotion/styled';
import type { FestivalPassSummary, PassAdminDialogState, PendingDeposit } from '@@types/festivalPassAdmin';
import PassHistorySection from '@components/super-admin/festival-pass/history/PassHistorySection';
import { colFlex } from '@styles/flexStyles';
import { mobileMediaQuery } from '@styles/globalStyles';
import DepositList from './DepositList';
import DepositSummary from './DepositSummary';

const Container = styled.div`
  gap: 32px;
  ${colFlex()}

  ${mobileMediaQuery} {
    gap: 16px;
  }
`;

const DepositArea = styled.div<{ isHiddenOnMobile: boolean }>`
  gap: 28px;
  ${colFlex()}

  ${mobileMediaQuery} {
    display: ${({ isHiddenOnMobile }) => (isHiddenOnMobile ? 'none' : 'flex')};
  }
`;

const HistoryArea = styled.div<{ isHiddenOnMobile: boolean }>`
  ${mobileMediaQuery} {
    display: ${({ isHiddenOnMobile }) => (isHiddenOnMobile ? 'none' : 'block')};
  }
`;

interface DepositTabProps {
  summary: FestivalPassSummary;
  deposits: PendingDeposit[];
  now: Date;
  isHistoryOnMobile: boolean;
  reloadKey: number;
  onOpenDialog: (dialog: PassAdminDialogState) => void;
  onHandled: () => void;
}

/** PC는 확인할 입금과 지난 기록을 한 화면에, 휴대폰은 고른 탭 하나만 보여 준다 */
function DepositTab({ summary, deposits, now, isHistoryOnMobile, reloadKey, onOpenDialog, onHandled }: DepositTabProps) {
  return (
    <Container>
      <DepositArea isHiddenOnMobile={isHistoryOnMobile}>
        <DepositSummary summary={summary} now={now} />
        <DepositList deposits={deposits} now={now} onOpenDialog={onOpenDialog} />
      </DepositArea>
      <HistoryArea isHiddenOnMobile={!isHistoryOnMobile}>
        <PassHistorySection reloadKey={reloadKey} onOpenDialog={onOpenDialog} onHandled={onHandled} />
      </HistoryArea>
    </Container>
  );
}

export default DepositTab;
