import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import useAuthentication from '@hooks/useAuthentication';
import { getApiErrorMessage, isApiErrorCode } from '@utils/apiError';
import { hasAuthErrors, pickAuthNote } from '@utils/authValidation';
import { REDIRECT_URL_PARAM, sanitizeRedirectUrl } from '@utils/redirectUrl';
import { API_ERROR_CODES } from '@constants/errorCodes';
import { USER_ROUTES } from '@constants/routes';

type LoginValueKey = 'loginId' | 'password';
type LoginErrors = Partial<Record<LoginValueKey | 'form', string>>;

const INITIAL_VALUES: Record<LoginValueKey, string> = { loginId: '', password: '' };

function getLoginFailure(error: unknown): LoginErrors {
  if (isApiErrorCode(error, API_ERROR_CODES.USER_NOT_FOUND)) return { loginId: '가입된 아이디가 아닙니다.' };
  if (isApiErrorCode(error, API_ERROR_CODES.LOGIN_FAILED)) return { password: '비밀번호가 맞지 않습니다.' };
  return { form: getApiErrorMessage(error, '로그인하지 못했습니다. 잠시 후 다시 시도해 주세요.') };
}

function useLoginForm() {
  const { login, isLoggedIn } = useAuthentication();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = sanitizeRedirectUrl(searchParams.get(REDIRECT_URL_PARAM));

  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState<LoginErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isLoggedIn()) navigate(redirectTo ?? USER_ROUTES.HOME);
  }, []);

  const changeValue = (key: LoginValueKey) => (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: '', form: '' }));
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const found: LoginErrors = {};
    if (!values.loginId.trim()) found.loginId = '아이디를 입력해 주세요.';
    if (!values.password) found.password = '비밀번호를 입력해 주세요.';
    if (hasAuthErrors(found)) {
      setErrors(found);
      return;
    }

    setIsSubmitting(true);
    try {
      await login(values.loginId.trim(), values.password, redirectTo);
    } catch (error) {
      setErrors(getLoginFailure(error));
      setIsSubmitting(false);
    }
  };

  const notes = {
    loginId: pickAuthNote(errors.loginId, '', ''),
    password: pickAuthNote(errors.password, '', ''),
  };

  return { values, notes, formError: errors.form ?? '', changeValue, submit };
}

export default useLoginForm;
