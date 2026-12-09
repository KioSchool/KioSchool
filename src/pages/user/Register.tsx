import { Link } from 'react-router-dom';
import styled from '@emotion/styled';
import { colFlex, rowFlex } from '@styles/flexStyles';
import useRegisterForm from '@hooks/user/useRegisterForm';
import PrivacyConsentFields from '@components/common/privacy/PrivacyConsentFields';
import AuthField from '@components/user/auth/AuthField';
import AuthFormError from '@components/user/auth/AuthFormError';
import AuthInput from '@components/user/auth/AuthInput';
import AuthLayout from '@components/user/auth/AuthLayout';
import AuthSideButton from '@components/user/auth/AuthSideButton';
import AuthSubmitButton from '@components/user/auth/AuthSubmitButton';
import { Color } from '@resources/colors';
import { USER_ROUTES } from '@constants/routes';
import { REGISTER_PRIVACY_REFUSAL_NOTICE } from '@constants/data/privacyConsentData';

const Form = styled.form`
  width: 100%;
  gap: 20px;
  ${colFlex()}
`;

const EmailDomainsLink = styled.a`
  color: ${Color.TEXT_SUBTLE};
  font-size: 13px;
  text-decoration: underline;

  &:hover {
    color: ${Color.KIO_ORANGE};
  }
`;

const ConsentField = styled(AuthField)`
  margin-top: 8px;
`;

const SubmitArea = styled.div`
  width: 100%;
  margin-top: 12px;
  gap: 12px;
  ${colFlex({ align: 'center' })}
`;

const LoginRow = styled.p`
  margin: 20px 0 0;
  color: ${Color.TEXT_SUBTLE};
  font-size: 14px;
  gap: 6px;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const LoginLink = styled(Link)`
  color: ${Color.TEXT_STRONG};
  font-weight: 500;
  text-decoration: underline;
`;

function Register() {
  const {
    values,
    notes,
    formError,
    changeValue,
    touchPassword,
    touchPasswordConfirm,
    checkLoginId,
    sendCode,
    checkCode,
    submit,
    runOnEnter,
    emailButtonLabel,
    isSendingCode,
    isCodeSent,
    isVerified,
    isSubmitting,
    isAgeConfirmed,
    setIsAgeConfirmed,
    isPrivacyConsented,
    setIsPrivacyConsented,
    isConsentChecked,
  } = useRegisterForm();

  return (
    <AuthLayout title="회원가입">
      <Form onSubmit={submit} noValidate>
        <AuthField label="이름" htmlFor="register-name" note={notes.name}>
          <AuthInput
            id="register-name"
            value={values.name}
            onChange={changeValue('name')}
            placeholder="이름"
            autoComplete="name"
            isError={notes.name?.kind === 'error'}
            aria-describedby="register-name-note"
          />
        </AuthField>

        <AuthField label="아이디" htmlFor="register-login-id" note={notes.loginId}>
          <AuthInput
            id="register-login-id"
            value={values.loginId}
            onChange={changeValue('loginId')}
            onKeyDown={runOnEnter(checkLoginId)}
            placeholder="아이디"
            autoComplete="username"
            isError={notes.loginId?.kind === 'error'}
            aria-describedby="register-login-id-note"
          />
          <AuthSideButton type="button" onClick={checkLoginId}>
            중복 확인
          </AuthSideButton>
        </AuthField>

        <AuthField label="비밀번호" htmlFor="register-password" note={notes.password}>
          <AuthInput
            id="register-password"
            type="password"
            value={values.password}
            onChange={changeValue('password')}
            onBlur={touchPassword}
            placeholder="비밀번호"
            autoComplete="new-password"
            isError={notes.password?.kind === 'error'}
            aria-describedby="register-password-note"
          />
        </AuthField>

        <AuthField label="비밀번호 확인" htmlFor="register-password-confirm" note={notes.passwordConfirm}>
          <AuthInput
            id="register-password-confirm"
            type="password"
            value={values.passwordConfirm}
            onChange={changeValue('passwordConfirm')}
            onBlur={touchPasswordConfirm}
            placeholder="비밀번호 한 번 더"
            autoComplete="new-password"
            isError={notes.passwordConfirm?.kind === 'error'}
            aria-describedby="register-password-confirm-note"
          />
        </AuthField>

        <AuthField
          label="학교 이메일"
          htmlFor="register-email"
          note={notes.email}
          labelAside={
            <EmailDomainsLink href={USER_ROUTES.EMAIL_DOMAINS} target="_blank" rel="noopener noreferrer">
              가입 가능한 학교 보기
            </EmailDomainsLink>
          }
        >
          <AuthInput
            id="register-email"
            type="email"
            value={values.email}
            onChange={changeValue('email')}
            onKeyDown={runOnEnter(sendCode)}
            placeholder="학교 이메일"
            autoComplete="email"
            isError={notes.email?.kind === 'error'}
            isDone={isVerified}
            aria-describedby="register-email-note"
          />
          <AuthSideButton type="button" onClick={sendCode} disabled={isVerified || isSendingCode}>
            {emailButtonLabel}
          </AuthSideButton>
        </AuthField>

        {isCodeSent && !isVerified && (
          <AuthField label="인증코드" htmlFor="register-code" note={notes.code}>
            <AuthInput
              id="register-code"
              value={values.code}
              onChange={changeValue('code')}
              onKeyDown={runOnEnter(checkCode)}
              placeholder="메일로 받은 인증코드"
              autoComplete="one-time-code"
              isError={notes.code?.kind === 'error'}
              aria-describedby="register-code-note"
            />
            <AuthSideButton type="button" onClick={checkCode}>
              확인
            </AuthSideButton>
          </AuthField>
        )}

        <ConsentField label="가입 동의">
          <PrivacyConsentFields
            variant="register"
            isAgeConfirmed={isAgeConfirmed}
            onAgeConfirmedChange={setIsAgeConfirmed}
            isPrivacyConsented={isPrivacyConsented}
            onPrivacyConsentedChange={setIsPrivacyConsented}
            refusalNotice={REGISTER_PRIVACY_REFUSAL_NOTICE}
          />
        </ConsentField>

        <SubmitArea>
          {formError && <AuthFormError role="alert">{formError}</AuthFormError>}
          <AuthSubmitButton type="submit" disabled={!isConsentChecked || isSubmitting}>
            회원가입
          </AuthSubmitButton>
        </SubmitArea>
      </Form>
      <LoginRow>
        이미 계정이 있나요?
        <LoginLink to={USER_ROUTES.LOGIN}>로그인</LoginLink>
      </LoginRow>
    </AuthLayout>
  );
}

export default Register;
