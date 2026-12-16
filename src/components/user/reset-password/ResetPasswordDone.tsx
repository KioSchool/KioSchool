import { useNavigate } from 'react-router-dom';
import AuthLayout from '@components/user/auth/AuthLayout';
import AuthStatusIcon from '@components/user/auth/AuthStatusIcon';
import AuthSubmitButton from '@components/user/auth/AuthSubmitButton';
import { USER_ROUTES } from '@constants/routes';

function ResetPasswordDone() {
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate(USER_ROUTES.LOGIN);
  };

  return (
    <AuthLayout title="비밀번호를 바꿨습니다" description="새 비밀번호로 로그인해 주세요." icon={<AuthStatusIcon kind="done" />}>
      <AuthSubmitButton type="button" onClick={handleLoginClick}>
        로그인하기
      </AuthSubmitButton>
    </AuthLayout>
  );
}

export default ResetPasswordDone;
