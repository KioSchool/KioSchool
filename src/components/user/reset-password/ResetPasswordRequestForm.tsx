import { Link } from 'react-router-dom';
import styled from '@emotion/styled';
import AuthField from '@components/user/auth/AuthField';
import AuthFormError from '@components/user/auth/AuthFormError';
import AuthInput from '@components/user/auth/AuthInput';
import AuthLayout from '@components/user/auth/AuthLayout';
import AuthSubmitButton from '@components/user/auth/AuthSubmitButton';
import { Color } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import { USER_ROUTES } from '@constants/routes';
import type { ResetPasswordRequestState } from '@hooks/user/useResetPasswordRequest';

const Form = styled.form`
  width: 100%;
  gap: 20px;
  ${colFlex()}
`;

const SubmitArea = styled.div`
  width: 100%;
  margin-top: 8px;
  gap: 12px;
  ${colFlex({ align: 'center' })}
`;

const BackLink = styled(Link)`
  margin-top: 20px;
  color: ${Color.TEXT_SUBTLE};
  font-size: 14px;
  text-decoration: none;

  &:hover {
    color: ${Color.TEXT_STRONG};
    text-decoration: underline;
  }
`;

interface ResetPasswordRequestFormProps {
  request: ResetPasswordRequestState;
}

function ResetPasswordRequestForm({ request }: ResetPasswordRequestFormProps) {
  const { values, notes, formError, changeValue, submit, isSending } = request;

  return (
    <AuthLayout title="비밀번호 찾기" description={'가입할 때 쓴 아이디와 이메일을 넣으면\n새 비밀번호를 정하는 링크를 메일로 보냅니다.'}>
      <Form onSubmit={submit} noValidate>
        <AuthField label="아이디" htmlFor="reset-login-id" note={notes.loginId}>
          <AuthInput
            id="reset-login-id"
            value={values.loginId}
            onChange={changeValue('loginId')}
            placeholder="아이디"
            autoComplete="username"
            autoCapitalize="none"
            autoFocus
            isError={notes.loginId?.kind === 'error'}
            aria-describedby="reset-login-id-note"
          />
        </AuthField>

        <AuthField label="이메일" htmlFor="reset-email" note={notes.email}>
          <AuthInput
            id="reset-email"
            type="email"
            value={values.email}
            onChange={changeValue('email')}
            placeholder="가입할 때 쓴 이메일"
            autoComplete="email"
            isError={notes.email?.kind === 'error'}
            aria-describedby="reset-email-note"
          />
        </AuthField>

        <SubmitArea>
          {formError && <AuthFormError role="alert">{formError}</AuthFormError>}
          <AuthSubmitButton type="submit" disabled={isSending}>
            {isSending ? '보내는 중…' : '링크 받기'}
          </AuthSubmitButton>
        </SubmitArea>
      </Form>
      <BackLink to={USER_ROUTES.LOGIN}>로그인으로 돌아가기</BackLink>
    </AuthLayout>
  );
}

export default ResetPasswordRequestForm;
