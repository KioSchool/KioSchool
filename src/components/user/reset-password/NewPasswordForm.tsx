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
import type { NewPasswordFormState } from '@hooks/user/useNewPasswordForm';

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

const RetryLink = styled(Link)`
  color: ${Color.TEXT_STRONG};
  font-size: 14px;
  font-weight: 500;
  text-decoration: underline;

  &:hover {
    color: ${Color.KIO_ORANGE};
  }
`;

interface NewPasswordFormProps {
  form: NewPasswordFormState;
}

function NewPasswordForm({ form }: NewPasswordFormProps) {
  const { values, notes, formError, changeValue, touchPassword, touchPasswordConfirm, submit, isSubmitting, isLinkInvalid } = form;

  return (
    <AuthLayout title="새 비밀번호 정하기" description="로그인할 때 쓸 새 비밀번호를 정해 주세요.">
      <Form onSubmit={submit} noValidate>
        <AuthField label="새 비밀번호" htmlFor="new-password" note={notes.password}>
          <AuthInput
            id="new-password"
            type="password"
            value={values.password}
            onChange={changeValue('password')}
            onBlur={touchPassword}
            placeholder="새 비밀번호"
            autoComplete="new-password"
            autoFocus
            isError={notes.password?.kind === 'error'}
            aria-describedby="new-password-note"
          />
        </AuthField>

        <AuthField label="새 비밀번호 확인" htmlFor="new-password-confirm" note={notes.passwordConfirm}>
          <AuthInput
            id="new-password-confirm"
            type="password"
            value={values.passwordConfirm}
            onChange={changeValue('passwordConfirm')}
            onBlur={touchPasswordConfirm}
            placeholder="새 비밀번호 한 번 더"
            autoComplete="new-password"
            isError={notes.passwordConfirm?.kind === 'error'}
            aria-describedby="new-password-confirm-note"
          />
        </AuthField>

        <SubmitArea>
          {formError && <AuthFormError role="alert">{formError}</AuthFormError>}
          {isLinkInvalid && <RetryLink to={USER_ROUTES.RESET_PASSWORD}>링크 다시 받기</RetryLink>}
          <AuthSubmitButton type="submit" disabled={isSubmitting}>
            비밀번호 바꾸기
          </AuthSubmitButton>
        </SubmitArea>
      </Form>
    </AuthLayout>
  );
}

export default NewPasswordForm;
