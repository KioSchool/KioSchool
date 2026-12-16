import { useState } from 'react';
import useAuthentication from '@hooks/useAuthentication';
import { getApiErrorMessage, isApiErrorCode } from '@utils/apiError';
import { hasAuthErrors, pickAuthNote } from '@utils/authValidation';
import { API_ERROR_CODES } from '@constants/errorCodes';
import type { AuthFieldNote } from '@components/user/auth/AuthField';

type RequestValueKey = 'loginId' | 'email';
type RequestErrors = Partial<Record<RequestValueKey | 'form', string>>;

const INITIAL_VALUES: Record<RequestValueKey, string> = { loginId: '', email: '' };

function getSendFailure(error: unknown): string {
  if (isApiErrorCode(error, API_ERROR_CODES.USER_NOT_FOUND)) return '아이디와 이메일이 맞는 계정이 없습니다.';
  return getApiErrorMessage(error, '메일을 보내지 못했습니다. 잠시 후 다시 시도해 주세요.');
}

function useResetPasswordRequest() {
  const { sendResetPasswordLink } = useAuthentication();

  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState<RequestErrors>({});
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [resendNote, setResendNote] = useState<AuthFieldNote | null>(null);

  const loginId = values.loginId.trim();
  const email = values.email.trim();

  const changeValue = (key: RequestValueKey) => (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: '', form: '' }));
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSending) return;

    const found: RequestErrors = {};
    if (!loginId) found.loginId = '아이디를 입력해 주세요.';
    if (!email) found.email = '이메일을 입력해 주세요.';
    if (hasAuthErrors(found)) {
      setErrors(found);
      return;
    }

    setIsSending(true);
    try {
      await sendResetPasswordLink(loginId, email);
      setIsSent(true);
    } catch (error) {
      setErrors({ form: getSendFailure(error) });
    } finally {
      setIsSending(false);
    }
  };

  const resend = async () => {
    if (isSending) return;

    setIsSending(true);
    setResendNote(null);
    try {
      await sendResetPasswordLink(loginId, email);
      setResendNote({ text: '메일을 다시 보냈습니다. 가장 최근에 받은 메일의 링크를 눌러 주세요.', kind: 'success' });
    } catch (error) {
      setResendNote({ text: getSendFailure(error), kind: 'error' });
    } finally {
      setIsSending(false);
    }
  };

  const notes = {
    loginId: pickAuthNote(errors.loginId, '', ''),
    email: pickAuthNote(errors.email, '', ''),
  };

  return { values, notes, formError: errors.form ?? '', changeValue, submit, resend, resendNote, isSending, isSent, sentEmail: email };
}

export type ResetPasswordRequestState = ReturnType<typeof useResetPasswordRequest>;

export default useResetPasswordRequest;
