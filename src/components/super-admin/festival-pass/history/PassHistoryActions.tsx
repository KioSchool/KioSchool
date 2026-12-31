import { useState } from 'react';
import styled from '@emotion/styled';
import { toast } from 'react-toastify';
import type { PassAdminDialogState, PassHistoryRow } from '@@types/festivalPassAdmin';
import useSuperAdminFestivalPass from '@hooks/super-admin/useSuperAdminFestivalPass';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import { notifyActionFailure } from '@utils/actionFailure';
import { getHistoryNames } from '@utils/festivalPassAdmin';

const Container = styled.div`
  gap: 16px;
  ${rowFlex({ justify: 'flex-end', align: 'center' })}
`;

const TextButton = styled.button`
  padding: 6px 0;
  border: none;
  background: none;
  color: ${Color.TEXT_DEFAULT};
  font-size: 14px;
  text-decoration: underline;
  text-underline-offset: 3px;
  white-space: nowrap;
  cursor: pointer;

  &:disabled {
    color: ${Color.DISABLED_GREY};
    cursor: default;
  }
`;

interface PassHistoryActionsProps {
  row: PassHistoryRow;
  onOpenDialog: (dialog: PassAdminDialogState) => void;
  onHandled: () => void;
}

function PassHistoryActions({ row, onOpenDialog, onHandled }: PassHistoryActionsProps) {
  const { reopenRequest } = useSuperAdminFestivalPass();
  const [isReopening, setIsReopening] = useState(false);
  const { status, passId, requestId, workspace, amount } = row;
  const isIssued = status === 'ISSUED' || status === 'ISSUED_FREE';

  const handleReopen = () => {
    if (requestId === null) return;
    setIsReopening(true);
    reopenRequest(requestId)
      .then(() => toast.success(`${workspace.name}의 요청을 확인할 입금으로 옮겼어요.`))
      .catch((error) => notifyActionFailure(error, '확인할 입금으로 옮기지 못했습니다. 잠시 후 다시 시도해 주세요.'))
      .finally(() => {
        setIsReopening(false);
        onHandled();
      });
  };

  if (status === 'DEPOSIT_NOT_FOUND' && requestId !== null) {
    return (
      <Container>
        <TextButton type="button" onClick={() => onOpenDialog({ type: 'cancel-request', requestId, workspaceName: workspace.name })}>
          요청 닫기
        </TextButton>
        <TextButton type="button" disabled={isReopening} onClick={handleReopen}>
          다시 확인
        </TextButton>
      </Container>
    );
  }

  if (!isIssued || passId === null) return null;

  const refundTarget = { type: 'pass' as const, id: passId, workspaceName: workspace.name, senderName: getHistoryNames(row).name, amount };

  return (
    <Container>
      {status === 'ISSUED' && (
        <TextButton type="button" onClick={() => onOpenDialog({ type: 'refund', target: refundTarget })}>
          환불
        </TextButton>
      )}
      <TextButton type="button" onClick={() => onOpenDialog({ type: 'revoke', passId, workspaceName: workspace.name })}>
        발급 취소
      </TextButton>
    </Container>
  );
}

export default PassHistoryActions;
