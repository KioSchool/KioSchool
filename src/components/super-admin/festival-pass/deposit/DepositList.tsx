import styled from '@emotion/styled';
import type { PassAdminDialogState, PendingDeposit } from '@@types/festivalPassAdmin';
import PassAdminSectionHeader from '@components/super-admin/festival-pass/PassAdminSectionHeader';
import PassAdminMessage from '@components/super-admin/festival-pass/PassAdminMessage';
import { Color } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import DepositCard from './DepositCard';

const Container = styled.section`
  gap: 12px;
  ${colFlex()}
`;

const List = styled.ul`
  margin: 0;
  padding: 0;
  gap: 12px;
  list-style: none;
  ${colFlex()}
`;

const SortLabel = styled.span`
  color: ${Color.TEXT_SUBTLE};
  font-size: 14px;
`;

interface DepositListProps {
  deposits: PendingDeposit[];
  now: Date;
  onOpenDialog: (dialog: PassAdminDialogState) => void;
}

function DepositList({ deposits, now, onOpenDialog }: DepositListProps) {
  return (
    <Container>
      <PassAdminSectionHeader title="확인할 입금">{deposits.length > 1 && <SortLabel>오래 기다린 순</SortLabel>}</PassAdminSectionHeader>
      {deposits.length === 0 && <PassAdminMessage>확인할 입금이 없어요.</PassAdminMessage>}
      <List>
        {deposits.map((deposit) => (
          <DepositCard key={deposit.id} deposit={deposit} now={now} onOpenDialog={onOpenDialog} />
        ))}
      </List>
    </Container>
  );
}

export default DepositList;
