import { useState } from 'react';
import { PASS_REASON_MAX_LENGTH } from '@constants/festivalPass';
import useSuperAdminFestivalPass from '@hooks/super-admin/useSuperAdminFestivalPass';
import DialogField from './DialogField';
import DialogNotice from './DialogNotice';
import PassAdminDialog from './PassAdminDialog';

interface RevokeDialogProps {
  passId: number;
  workspaceName: string;
  onClose: () => void;
  onDone: () => void;
}

function RevokeDialog({ passId, workspaceName, onClose, onDone }: RevokeDialogProps) {
  const { revokePass } = useSuperAdminFestivalPass();
  const [reason, setReason] = useState('');

  return (
    <PassAdminDialog
      title={`${workspaceName}의 발급을 취소할까요?`}
      description="취소하면 이 계정의 모든 주점에서 축제 패스를 바로 쓸 수 없게 돼요. 입금이 있었다면 먼저 돌려보내 주세요."
      submitLabel="발급 취소하기"
      cancelLabel="닫기"
      canSubmit={reason.trim().length > 0}
      successMessage={`${workspaceName}의 발급을 취소했어요.`}
      failureMessage="발급을 취소하지 못했습니다. 잠시 후 다시 시도해 주세요."
      onSubmit={() => revokePass(passId, reason.trim())}
      onClose={onClose}
      onDone={onDone}
    >
      <DialogField
        label="이유"
        placeholder="예: 다른 주점에 잘못 발급함"
        maxLength={PASS_REASON_MAX_LENGTH}
        value={reason}
        onChange={(event) => setReason(event.target.value)}
      />
      <DialogNotice>운영진에게 잘못 발급되어 취소했다고 이메일로 알려요.</DialogNotice>
    </PassAdminDialog>
  );
}

export default RevokeDialog;
