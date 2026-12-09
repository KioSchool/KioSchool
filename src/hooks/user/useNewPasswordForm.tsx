import { useState } from 'react';
import useAuthentication from '@hooks/useAuthentication';
import { getApiErrorMessage, isApiErrorCode } from '@utils/apiError';
import { PASSWORD_MISMATCH_MESSAGE, PASSWORD_RULE_HELP, getPasswordRuleError, hasAuthErrors, pickAuthNote } from '@utils/authValidation';
import { API_ERROR_CODES } from '@constants/errorCodes';

type NewPasswordValueKey = 'password' | 'passwordConfirm';
type NewPasswordErrors = Partial<Record<NewPasswordValueKey | 'form', string>>;

const INITIAL_VALUES: Record<NewPasswordValueKey, string> = { password: '', passwordConfirm: '' };

// 링크의 코드가 없거나 이미 쓰였으면 서버가 USER_NOT_FOUND를 준다
function isLinkInvalidError(error: unknown): boolean {
  return isApiErrorCode(error, API_ERROR_CODES.USER_NOT_FOUND);
}

function getResetFailure(error: unknown): string {
  if (isLinkInvalidError(error)) return '링크가 만료됐거나 이미 쓴 링크입니다. 비밀번호 찾기를 다시 해 주세요.';
  return getApiErrorMessage(error, '비밀번호를 바꾸지 못했습니다. 잠시 후 다시 시도해 주세요.');
}

function useNewPasswordForm(code: string | null) {
  const { resetPassword } = useAuthentication();

  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState<NewPasswordErrors>({});
  const [isPasswordTouched, setIsPasswordTouched] = useState(false);
  const [isPasswordConfirmTouched, setIsPasswordConfirmTouched] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isChanged, setIsChanged] = useState(false);
  const [isLinkInvalid, setIsLinkInvalid] = useState(false);

  const passwordRuleError = getPasswordRuleError(values.password);
  const isPasswordMismatch = values.passwordConfirm !== '' && values.password !== values.passwordConfirm;

  const changeValue = (key: NewPasswordValueKey) => (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      const next = { ...prev, [key]: '', form: '' };
      if (key === 'password') next.passwordConfirm = '';
      return next;
    });
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!code || isSubmitting) return;

    const found: NewPasswordErrors = {};
    if (!values.password) found.password = '새 비밀번호를 입력해 주세요.';
    if (passwordRuleError) found.password = passwordRuleError;
    if (!values.passwordConfirm) found.passwordConfirm = '새 비밀번호를 한 번 더 입력해 주세요.';
    if (isPasswordMismatch) found.passwordConfirm = PASSWORD_MISMATCH_MESSAGE;
    if (hasAuthErrors(found)) {
      setErrors((prev) => ({ ...prev, ...found }));
      setIsPasswordTouched(true);
      setIsPasswordConfirmTouched(true);
      return;
    }

    setIsSubmitting(true);
    try {
      await resetPassword(values.password, code);
      setIsChanged(true);
    } catch (error) {
      setIsLinkInvalid(isLinkInvalidError(error));
      setErrors({ form: getResetFailure(error) });
    } finally {
      setIsSubmitting(false);
    }
  };

  const passwordLiveError = isPasswordTouched ? passwordRuleError : '';
  const passwordConfirmLiveError = isPasswordConfirmTouched && isPasswordMismatch ? PASSWORD_MISMATCH_MESSAGE : '';

  const notes = {
    password: pickAuthNote(errors.password || passwordLiveError, '', PASSWORD_RULE_HELP),
    passwordConfirm: pickAuthNote(errors.passwordConfirm || passwordConfirmLiveError, '', ''),
  };

  return {
    values,
    notes,
    formError: errors.form ?? '',
    changeValue,
    touchPassword: () => setIsPasswordTouched(true),
    touchPasswordConfirm: () => setIsPasswordConfirmTouched(true),
    submit,
    isSubmitting,
    isChanged,
    isLinkInvalid,
  };
}

export type NewPasswordFormState = ReturnType<typeof useNewPasswordForm>;

export default useNewPasswordForm;
