import styled from '@emotion/styled';
import type { PendingDeposit } from '@@types/festivalPassAdmin';
import useSuperAdminFestivalPass from '@hooks/super-admin/useSuperAdminFestivalPass';
import { Color } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import { getDepositSearchRange } from '@utils/festivalPassAdmin';
import { formatCurrency } from '@utils/formatNumber';
import DialogNotice from './DialogNotice';
import PassAdminDialog from './PassAdminDialog';

const MailPreview = styled.div`
  gap: 6px;
  ${colFlex()}
`;

const PreviewLabel = styled.span`
  color: ${Color.TEXT_DEFAULT};
  font-size: 14px;
`;

const Mail = styled.div`
  padding: 18px;
  gap: 6px;
  border: 1px solid ${Color.BORDER_GREY};
  border-radius: 12px;
  color: ${Color.TEXT_DEFAULT};
  font-size: 15px;
  line-height: 1.55;
  white-space: pre-line;
  ${colFlex()}
`;

const MailTitle = styled.strong`
  color: ${Color.TEXT_STRONG};
  font-size: 17px;
`;

interface DepositNotFoundDialogProps {
  deposit: PendingDeposit;
  onClose: () => void;
  onDone: () => void;
}

function DepositNotFoundDialog({ deposit, onClose, onDone }: DepositNotFoundDialogProps) {
  const { markDepositNotFound } = useSuperAdminFestivalPass();
  const { id, workspace, depositorName, reportedDepositorName, requestedAt } = deposit;
  const amount = formatCurrency(deposit.amount);
  const { from, until } = getDepositSearchRange(requestedAt);

  const names = reportedDepositorName ? `${depositorName} 또는 ${reportedDepositorName}` : depositorName;
  const mailBody = [
    `${names} 이름으로 들어온 ${amount}이 아직 없습니다.`,
    `이미 보냈다면 축제 패스 화면에서 입금한 이름을 ${reportedDepositorName ? '다시 확인해' : '알려'} 주시기 바랍니다.`,
    '아직 보내지 않았다면 QR을 다시 볼 수 있습니다.',
  ].join('\n');

  return (
    <PassAdminDialog
      title="통장에 입금이 없나요?"
      submitLabel="메일 보내기"
      successMessage={`${workspace.name} 운영진에게 메일을 보냈어요.`}
      failureMessage="입금 없음으로 바꾸지 못했습니다. 잠시 후 다시 시도해 주세요."
      onSubmit={() => markDepositNotFound(id)}
      onClose={onClose}
      onDone={onDone}
    >
      <DialogNotice isWarning>{`이름을 바꾸지 않고 보냈을 수 있어요.\n${from}부터 ${until} 사이의 ${amount}을 먼저 찾아보세요.`}</DialogNotice>
      <MailPreview>
        <PreviewLabel>운영진에게 보내는 메일</PreviewLabel>
        <Mail>
          <MailTitle>입금을 확인하지 못했습니다</MailTitle>
          {mailBody}
        </Mail>
      </MailPreview>
    </PassAdminDialog>
  );
}

export default DepositNotFoundDialog;
