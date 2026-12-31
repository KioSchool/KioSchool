import styled from '@emotion/styled';
import type { PassAdminDialogState, PendingDeposit } from '@@types/festivalPassAdmin';
import NewCommonButton from '@components/common/button/NewCommonButton';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { mobileMediaQuery } from '@styles/globalStyles';
import {
  formatRequestedAt,
  formatWaitingTime,
  getDepositWorkspaceLabel,
  getSenderName,
  getWaitingMinutes,
  LONG_WAITING_MINUTES,
} from '@utils/festivalPassAdmin';
import { formatCurrency } from '@utils/formatNumber';
import DepositMoreMenu from './DepositMoreMenu';

const Container = styled.li<{ isLongWaiting: boolean }>`
  display: grid;
  grid-template: 'waiting workspace sender owner amount actions menu' auto / 1fr 1.5fr 0.9fr 0.8fr 0.8fr auto auto;
  align-items: center;
  gap: 12px;
  padding: 18px 16px 18px 22px;
  border: 1px solid ${({ isLongWaiting }) => (isLongWaiting ? '#ffd7b8' : Color.BORDER_GREY)};
  border-radius: 14px;
  background: ${({ isLongWaiting }) => (isLongWaiting ? '#fffaf5' : Color.WHITE)};

  ${mobileMediaQuery} {
    grid-template:
      'workspace waiting menu' auto
      'sender amount amount' auto
      'actions actions actions' auto / minmax(0, 1fr) auto 28px;
    gap: 14px 0;
    padding: 18px;
  }
`;

const Cell = styled.div<{ area: string }>`
  grid-area: ${({ area }) => area};
  min-width: 0;
  gap: 2px;
  ${colFlex()}
`;

const WaitingCell = styled(Cell)`
  ${mobileMediaQuery} {
    align-self: start;
    text-align: right;
  }
`;

const OwnerCell = styled(Cell)`
  ${mobileMediaQuery} {
    display: none;
  }
`;

const MoneyCell = styled(Cell)`
  ${mobileMediaQuery} {
    height: 100%;
    box-sizing: border-box;
    padding: 12px 14px;
    background: #f7f8fa;
    ${colFlex({ justify: 'center' })}

    &:nth-of-type(3) {
      border-radius: 10px 0 0 10px;
    }

    &:nth-of-type(5) {
      border-radius: 0 10px 10px 0;
      text-align: right;
    }
  }
`;

const Title = styled.strong<{ isHighlighted?: boolean }>`
  color: ${({ isHighlighted }) => (isHighlighted ? Color.KIO_ORANGE_DARK : Color.TEXT_STRONG)};
  font-size: 17px;
  line-height: 1.5;
  overflow-wrap: anywhere;
`;

const Sub = styled.span`
  color: ${Color.TEXT_SUBTLE};
  font-size: 14px;
  line-height: 1.5;
`;

const RequestedAt = styled(Sub)`
  ${mobileMediaQuery} {
    display: none;
  }
`;

const MobileOwner = styled.span`
  display: none;

  ${mobileMediaQuery} {
    display: inline;
  }
`;

const Value = styled.strong`
  color: ${Color.TEXT_STRONG};
  font-size: 18px;
  line-height: 1.4;
  overflow-wrap: anywhere;

  ${mobileMediaQuery} {
    font-size: 22px;
  }
`;

const Actions = styled.div`
  grid-area: actions;
  gap: 8px;
  ${rowFlex({ align: 'center' })}
`;

const ActionButton = styled(NewCommonButton)`
  font-weight: 700;

  ${mobileMediaQuery} {
    flex: 1;
    width: auto;
    height: 46px;
    border-radius: 23px;
  }
`;

const MenuCell = styled.div`
  grid-area: menu;

  ${mobileMediaQuery} {
    align-self: start;
    margin: -3px -8px 0 0;
  }
`;

const NOT_FOUND_COLORS = { background: Color.WHITE, color: Color.TEXT_DEFAULT, border: `1px solid ${Color.HEAVY_GREY}`, hoverBackground: Color.LIGHT_GREY };

interface DepositCardProps {
  deposit: PendingDeposit;
  now: Date;
  onOpenDialog: (dialog: PassAdminDialogState) => void;
}

function DepositCard({ deposit, now, onOpenDialog }: DepositCardProps) {
  const { id, workspace, ownerName, amount, requestedAt, reportedDepositorName } = deposit;
  const waitingMinutes = getWaitingMinutes(requestedAt, now);
  const isLongWaiting = waitingMinutes >= LONG_WAITING_MINUTES;
  const senderName = getSenderName(deposit);

  const handleRefund = () => onOpenDialog({ type: 'refund', target: { type: 'request', id, workspaceName: workspace.name, senderName, amount } });

  return (
    <Container isLongWaiting={isLongWaiting}>
      <WaitingCell area="waiting">
        <Title isHighlighted={isLongWaiting}>{formatWaitingTime(waitingMinutes)}</Title>
        <RequestedAt>{formatRequestedAt(requestedAt, now)}에 요청</RequestedAt>
      </WaitingCell>
      <Cell area="workspace">
        <Title>{workspace.name}</Title>
        <Sub>
          {getDepositWorkspaceLabel(deposit)}
          <MobileOwner> · 운영진 {ownerName}</MobileOwner>
        </Sub>
      </Cell>
      <MoneyCell area="sender">
        <Sub>{reportedDepositorName ? '다시 적은 이름' : '보내는 사람'}</Sub>
        <Value>{senderName}</Value>
      </MoneyCell>
      <OwnerCell area="owner">
        <Sub>운영진</Sub>
        <Value>{ownerName}</Value>
      </OwnerCell>
      <MoneyCell area="amount">
        <Sub>금액</Sub>
        <Value>{formatCurrency(amount)}</Value>
      </MoneyCell>
      <Actions>
        <ActionButton
          type="button"
          customSize={{ width: 92, height: 42, font: 14, borderRadius: 21, padding: 0 }}
          customColors={NOT_FOUND_COLORS}
          onClick={() => onOpenDialog({ type: 'deposit-not-found', deposit })}
        >
          입금 없음
        </ActionButton>
        <ActionButton
          type="button"
          customSize={{ width: 148, height: 42, font: 14, borderRadius: 21, padding: 0 }}
          onClick={() => onOpenDialog({ type: 'issue', deposit })}
        >
          입금 확인하고 발급
        </ActionButton>
      </Actions>
      <MenuCell>
        <DepositMoreMenu onRefund={handleRefund} />
      </MenuCell>
    </Container>
  );
}

export default DepositCard;
