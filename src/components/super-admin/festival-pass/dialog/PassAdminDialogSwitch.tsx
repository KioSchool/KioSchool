import { match } from 'ts-pattern';
import type { PassAdminDialogState } from '@@types/festivalPassAdmin';
import CancelRequestDialog from './CancelRequestDialog';
import DepositNotFoundDialog from './DepositNotFoundDialog';
import FreeIssueDialog from './FreeIssueDialog';
import IssueDialog from './IssueDialog';
import RefundDialog from './RefundDialog';
import RevokeDialog from './RevokeDialog';

interface PassAdminDialogSwitchProps {
  dialog: PassAdminDialogState;
  expiresOn: string | null;
  onClose: () => void;
  onDone: () => void;
}

function PassAdminDialogSwitch({ dialog, expiresOn, onClose, onDone }: PassAdminDialogSwitchProps) {
  const handlers = { onClose, onDone };

  return match(dialog)
    .with({ type: 'issue' }, ({ deposit }) => <IssueDialog deposit={deposit} {...handlers} />)
    .with({ type: 'deposit-not-found' }, ({ deposit }) => <DepositNotFoundDialog deposit={deposit} {...handlers} />)
    .with({ type: 'refund' }, ({ target }) => <RefundDialog target={target} {...handlers} />)
    .with({ type: 'revoke' }, ({ passId, workspaceName }) => <RevokeDialog passId={passId} workspaceName={workspaceName} {...handlers} />)
    .with({ type: 'cancel-request' }, ({ requestId, workspaceName }) => (
      <CancelRequestDialog requestId={requestId} workspaceName={workspaceName} {...handlers} />
    ))
    .with({ type: 'issue-free' }, () => <FreeIssueDialog expiresOn={expiresOn} {...handlers} />)
    .exhaustive();
}

export default PassAdminDialogSwitch;
