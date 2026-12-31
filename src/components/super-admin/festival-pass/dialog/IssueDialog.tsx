import { useState } from 'react';
import type { PendingDeposit } from '@@types/festivalPassAdmin';
import useSuperAdminFestivalPass from '@hooks/super-admin/useSuperAdminFestivalPass';
import { formatRequestedAt, getSenderName } from '@utils/festivalPassAdmin';
import { formatCurrency } from '@utils/formatNumber';
import DialogFacts from './DialogFacts';
import DialogField from './DialogField';
import DialogNotice from './DialogNotice';
import PassAdminDialog from './PassAdminDialog';

const BANK_NAME_MAX_LENGTH = 50;

interface IssueDialogProps {
  deposit: PendingDeposit;
  onClose: () => void;
  onDone: () => void;
}

function IssueDialog({ deposit, onClose, onDone }: IssueDialogProps) {
  const { issue } = useSuperAdminFestivalPass();
  const { id, workspace, depositorName, reportedDepositorName, ownerName, amount, requestedAt } = deposit;
  const [bankName, setBankName] = useState(getSenderName(deposit));

  const facts = [
    { label: '보내는 사람', value: depositorName },
    ...(reportedDepositorName ? [{ label: '다시 적은 이름', value: reportedDepositorName }] : []),
    { label: '운영진', value: ownerName },
    { label: '금액', value: formatCurrency(amount) },
    { label: '요청한 시각', value: formatRequestedAt(requestedAt, new Date()) },
  ];

  return (
    <PassAdminDialog
      title={`${workspace.name}의 축제 패스를 발급할까요?`}
      submitLabel="발급하기"
      canSubmit={bankName.trim().length > 0}
      successMessage={`${workspace.name}에 축제 패스를 발급했어요.`}
      failureMessage="축제 패스를 발급하지 못했습니다. 잠시 후 다시 시도해 주세요."
      onSubmit={() => issue(id, bankName.trim())}
      onClose={onClose}
      onDone={onDone}
    >
      <DialogFacts facts={facts} />
      <DialogField
        label="통장에 찍힌 이름"
        hint="이름이 다르면 통장에 찍힌 대로 고쳐 주세요."
        maxLength={BANK_NAME_MAX_LENGTH}
        value={bankName}
        onChange={(event) => setBankName(event.target.value)}
      />
      <DialogNotice>{'발급하면 운영진에게 이메일로 알려요.\n그 뒤로는 축제 취소나 장애일 때만 환불해요.'}</DialogNotice>
    </PassAdminDialog>
  );
}

export default IssueDialog;
