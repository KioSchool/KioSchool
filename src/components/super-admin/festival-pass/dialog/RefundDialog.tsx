import { useState } from 'react';
import type { RefundTarget } from '@@types/festivalPassAdmin';
import { PASS_REASON_MAX_LENGTH } from '@constants/festivalPass';
import useSuperAdminFestivalPass from '@hooks/super-admin/useSuperAdminFestivalPass';
import { formatCurrency } from '@utils/formatNumber';
import DialogFacts from './DialogFacts';
import DialogField from './DialogField';
import DialogNotice from './DialogNotice';
import PassAdminDialog from './PassAdminDialog';

interface RefundDialogProps {
  target: RefundTarget;
  onClose: () => void;
  onDone: () => void;
}

function RefundDialog({ target, onClose, onDone }: RefundDialogProps) {
  const { refundRequest, refundPass } = useSuperAdminFestivalPass();
  const { type, id, workspaceName, senderName } = target;
  const [reason, setReason] = useState('');
  const amount = formatCurrency(target.amount);
  const isIssued = type === 'pass';
  const refund = isIssued ? refundPass : refundRequest;

  return (
    <PassAdminDialog
      title="돈을 돌려보냈나요?"
      description={`통장에서 ${amount}을 먼저 보낸 뒤 눌러 주세요.`}
      submitLabel="환불로 기록하기"
      canSubmit={reason.trim().length > 0}
      successMessage={`${workspaceName}의 환불을 기록했어요.`}
      failureMessage="환불을 기록하지 못했습니다. 잠시 후 다시 시도해 주세요."
      onSubmit={() => refund(id, reason.trim())}
      onClose={onClose}
      onDone={onDone}
    >
      <DialogFacts
        facts={[
          { label: '주점', value: workspaceName },
          { label: '보낸 사람', value: senderName },
          { label: '금액', value: amount },
        ]}
      />
      <DialogField
        label="이유"
        placeholder="예: 축제가 취소됨"
        maxLength={PASS_REASON_MAX_LENGTH}
        value={reason}
        onChange={(event) => setReason(event.target.value)}
      />
      <DialogNotice>{isIssued ? '축제 패스가 바로 꺼지고, 운영진에게 이메일로 알려요.' : '요청을 닫고 운영진에게 환불했다고 이메일로 알려요.'}</DialogNotice>
    </PassAdminDialog>
  );
}

export default RefundDialog;
