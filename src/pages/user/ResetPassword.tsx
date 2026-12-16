import { useSearchParams } from 'react-router-dom';
import useNewPasswordForm from '@hooks/user/useNewPasswordForm';
import useResetPasswordRequest from '@hooks/user/useResetPasswordRequest';
import NewPasswordForm from '@components/user/reset-password/NewPasswordForm';
import ResetPasswordDone from '@components/user/reset-password/ResetPasswordDone';
import ResetPasswordRequestForm from '@components/user/reset-password/ResetPasswordRequestForm';
import ResetPasswordSent from '@components/user/reset-password/ResetPasswordSent';

function ResetPassword() {
  const [searchParams] = useSearchParams();
  const code = searchParams.get('code');
  const request = useResetPasswordRequest();
  const newPasswordForm = useNewPasswordForm(code);

  if (code && newPasswordForm.isChanged) return <ResetPasswordDone />;
  if (code) return <NewPasswordForm form={newPasswordForm} />;
  if (request.isSent) return <ResetPasswordSent request={request} />;
  return <ResetPasswordRequestForm request={request} />;
}

export default ResetPassword;
