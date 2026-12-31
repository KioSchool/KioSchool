import { useRef, useState } from 'react';
import type { WorkspaceAdminDetail } from '@@types/index';
import { PASS_REASON_MAX_LENGTH } from '@constants/festivalPass';
import useSuperAdminFestivalPass from '@hooks/super-admin/useSuperAdminFestivalPass';
import useSuperAdminWorkspace from '@hooks/super-admin/useSuperAdminWorkspace';
import { formatLongDate } from '@utils/festivalPassTime';
import DialogField from './DialogField';
import DialogNotice from './DialogNotice';
import PassAdminDialog from './PassAdminDialog';

interface FreeIssueDialogProps {
  expiresOn: string | null;
  onClose: () => void;
  onDone: () => void;
}

/** 주점 ID를 적고 칸을 벗어나면 주점과 운영진 이름을 찾아 맞는 주점인지 보여 준다 */
function FreeIssueDialog({ expiresOn, onClose, onDone }: FreeIssueDialogProps) {
  const { issueFree } = useSuperAdminFestivalPass();
  const { fetchWorkspaceDetail } = useSuperAdminWorkspace();
  const [workspaceId, setWorkspaceId] = useState('');
  const [workspace, setWorkspace] = useState<WorkspaceAdminDetail | null>(null);
  const [isMissing, setIsMissing] = useState(false);
  const [reason, setReason] = useState('');
  const lookupIdRef = useRef('');

  const handleIdChange = (value: string) => {
    lookupIdRef.current = '';
    setWorkspaceId(value.replace(/\D/g, ''));
    setWorkspace(null);
    setIsMissing(false);
  };

  const handleLookup = () => {
    if (!workspaceId || lookupIdRef.current === workspaceId) return;
    lookupIdRef.current = workspaceId;
    fetchWorkspaceDetail(Number(workspaceId)).then((foundWorkspace) => {
      if (lookupIdRef.current !== workspaceId) return;
      setWorkspace(foundWorkspace);
      setIsMissing(!foundWorkspace);
    });
  };

  const notice = expiresOn
    ? `이 계정의 모든 주점에서 ${formatLongDate(expiresOn)}까지 쓸 수 있어요.\n운영진에게 이메일로 알려요.`
    : '지금 파는 시즌이 없어서 발급할 수 없어요. 시즌을 먼저 등록해 주세요.';

  return (
    <PassAdminDialog
      title="무료로 발급"
      submitLabel="발급하기"
      canSubmit={expiresOn !== null && workspace !== null && reason.trim().length > 0}
      successMessage={`${workspace?.name}에 축제 패스를 무료로 발급했어요.`}
      failureMessage="축제 패스를 발급하지 못했습니다. 잠시 후 다시 시도해 주세요."
      onSubmit={() => issueFree(Number(workspaceId), reason.trim())}
      onClose={onClose}
      onDone={onDone}
    >
      <DialogField
        label="주점 ID"
        inputMode="numeric"
        value={workspaceId}
        suffix={workspace ? `${workspace.name} · ${workspace.owner.name}` : undefined}
        hint={isMissing ? '주점을 찾지 못했어요. ID를 확인해 주세요.' : undefined}
        onChange={(event) => handleIdChange(event.target.value)}
        onBlur={handleLookup}
      />
      <DialogField
        label="이유"
        placeholder="예: 장애 보상"
        hint="발급한 사람과 이유가 지난 기록에 남아요."
        maxLength={PASS_REASON_MAX_LENGTH}
        value={reason}
        onChange={(event) => setReason(event.target.value)}
      />
      <DialogNotice isWarning={expiresOn === null}>{notice}</DialogNotice>
    </PassAdminDialog>
  );
}

export default FreeIssueDialog;
