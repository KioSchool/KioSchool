import { Link } from 'react-router-dom';
import styled from '@emotion/styled';
import useLoginForm from '@hooks/user/useLoginForm';
import AuthField from '@components/user/auth/AuthField';
import AuthFormError from '@components/user/auth/AuthFormError';
import AuthInput from '@components/user/auth/AuthInput';
import AuthLayout from '@components/user/auth/AuthLayout';
import AuthSubmitButton from '@components/user/auth/AuthSubmitButton';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { USER_ROUTES } from '@constants/routes';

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

const LinkRow = styled.nav`
  margin-top: 20px;
  gap: 12px;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const SubLink = styled(Link)`
  color: ${Color.TEXT_SUBTLE};
  font-size: 14px;
  text-decoration: none;

  &:hover {
    color: ${Color.TEXT_STRONG};
    text-decoration: underline;
  }
`;

const Separator = styled.span`
  color: ${Color.DISABLED_GREY};
  font-size: 12px;
`;

function Login() {
  const { values, notes, formError, changeValue, submit } = useLoginForm();

  return (
    <AuthLayout title="로그인">
      <Form onSubmit={submit} noValidate>
        <AuthField label="아이디" htmlFor="login-id" note={notes.loginId}>
          <AuthInput
            id="login-id"
            value={values.loginId}
            onChange={changeValue('loginId')}
            placeholder="아이디"
            autoComplete="username"
            autoCapitalize="none"
            autoFocus
            isError={notes.loginId?.kind === 'error'}
            aria-describedby="login-id-note"
          />
        </AuthField>

        <AuthField label="비밀번호" htmlFor="login-password" note={notes.password}>
          <AuthInput
            id="login-password"
            type="password"
            value={values.password}
            onChange={changeValue('password')}
            placeholder="비밀번호"
            autoComplete="current-password"
            isError={notes.password?.kind === 'error'}
            aria-describedby="login-password-note"
          />
        </AuthField>

        <SubmitArea>
          {formError && <AuthFormError role="alert">{formError}</AuthFormError>}
          <AuthSubmitButton type="submit">로그인</AuthSubmitButton>
        </SubmitArea>
      </Form>
      <LinkRow aria-label="계정 찾기와 가입">
        <SubLink to={USER_ROUTES.RESET_PASSWORD}>비밀번호 찾기</SubLink>
        <Separator aria-hidden="true">|</Separator>
        <SubLink to={USER_ROUTES.REGISTER}>회원가입</SubLink>
      </LinkRow>
    </AuthLayout>
  );
}

export default Login;
