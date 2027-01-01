import useSuperAdminFestivalPass from '@hooks/super-admin/useSuperAdminFestivalPass';
import PassAdminDialog from './PassAdminDialog';

interface CancelRequestDialogProps {
  requestId: number;
  workspaceName: string;
  onClose: () => void;
  onDone: () => void;
}

function CancelRequestDialog({ requestId, workspaceName, onClose, onDone }: CancelRequestDialogProps) {
  const { cancelRequest } = useSuperAdminFestivalPass();

  return (
    <PassAdminDialog
      title={`${workspaceName}의 요청을 닫을까요?`}
      description="돈이 끝까지 들어오지 않은 요청을 닫아요. 이메일은 보내지 않고, 이 계정은 다시 살 수 있어요."
      submitLabel="요청 닫기"
      successMessage={`${workspaceName}의 요청을 닫았어요.`}
      failureMessage="요청을 닫지 못했습니다. 잠시 후 다시 시도해 주세요."
      onSubmit={() => cancelRequest(requestId)}
      onClose={onClose}
      onDone={onDone}
    />
  );
}

export default CancelRequestDialog;
