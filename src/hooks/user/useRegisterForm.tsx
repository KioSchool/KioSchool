import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useRegister from '@hooks/user/useRegister';
import { getApiErrorMessage } from '@utils/apiError';
import { USER_ROUTES } from '@constants/routes';
import type { AuthFieldNote } from '@components/user/auth/AuthField';

type RegisterValueKey = 'name' | 'loginId' | 'password' | 'passwordConfirm' | 'email' | 'code';
type RegisterErrorKey = RegisterValueKey | 'form';
type RegisterErrors = Partial<Record<RegisterErrorKey, string>>;

const INITIAL_VALUES: Record<RegisterValueKey, string> = { name: '', loginId: '', password: '', passwordConfirm: '', email: '', code: '' };

const LOGIN_ID_REGEX = /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]{4,20}$/;
const PASSWORD_REGEX = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])[a-zA-Z\d!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]{8,20}$/;

const REGISTER_HELP = {
  LOGIN_ID: '영문, 숫자를 섞어 4~20자',
  PASSWORD: '영문, 숫자, 특수문자를 섞어 8~20자',
  EMAIL: '학교 메일로만 가입할 수 있습니다.',
  CODE_SENT: '인증코드를 보냈습니다. 안 오면 스팸함을 확인해 주세요.',
} as const;

const PASSWORD_MISMATCH_MESSAGE = '비밀번호가 서로 다릅니다.';

function getLoginIdError(loginId: string): string {
  if (!loginId) return '아이디를 입력해 주세요.';
  if (loginId.includes(' ')) return '아이디에 띄어쓰기를 넣을 수 없습니다.';
  if (!LOGIN_ID_REGEX.test(loginId)) return '영문, 숫자를 섞어 4~20자로 입력해 주세요.';
  return '';
}

function getPasswordRuleError(password: string): string {
  if (password.includes(' ')) return '비밀번호에 띄어쓰기를 넣을 수 없습니다.';
  if (password && !PASSWORD_REGEX.test(password)) return '영문, 숫자, 특수문자를 섞어 8~20자로 입력해 주세요.';
  return '';
}

function pickNote(error: string | undefined, success: string, help: string): AuthFieldNote | null {
  if (error) return { text: error, kind: 'error' };
  if (success) return { text: success, kind: 'success' };
  if (help) return { text: help, kind: 'help' };
  return null;
}

function hasErrors(errors: RegisterErrors): boolean {
  return Object.values(errors).some(Boolean);
}

function useRegisterForm() {
  const { checkDuplicateId, registerUser, sendVerifyMail, verifyUser } = useRegister();
  const navigate = useNavigate();

  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [isPasswordTouched, setIsPasswordTouched] = useState(false);
  const [isPasswordConfirmTouched, setIsPasswordConfirmTouched] = useState(false);
  const [isAbleId, setIsAbleId] = useState(false);
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAgeConfirmed, setIsAgeConfirmed] = useState(false);
  const [isPrivacyConsented, setIsPrivacyConsented] = useState(false);
  const isConsentChecked = isAgeConfirmed && isPrivacyConsented;

  const passwordRuleError = getPasswordRuleError(values.password);
  const isPasswordMismatch = values.passwordConfirm !== '' && values.password !== values.passwordConfirm;

  const setError = (key: RegisterErrorKey, message: string) => {
    setErrors((prev) => ({ ...prev, [key]: message }));
  };

  const changeValue = (key: RegisterValueKey) => (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: '', form: '' }));
    if (key === 'loginId') setIsAbleId(false);
  };

  const findFieldErrors = (): RegisterErrors => {
    const found: RegisterErrors = {};
    if (!values.name.trim()) found.name = '이름을 입력해 주세요.';
    if (!isAbleId) found.loginId = getLoginIdError(values.loginId) || '아이디 중복 확인을 해 주세요.';
    if (!values.password) found.password = '비밀번호를 입력해 주세요.';
    if (passwordRuleError) found.password = passwordRuleError;
    if (!values.passwordConfirm) found.passwordConfirm = '비밀번호를 한 번 더 입력해 주세요.';
    if (isPasswordMismatch) found.passwordConfirm = PASSWORD_MISMATCH_MESSAGE;
    return found;
  };

  const showErrors = (found: RegisterErrors) => {
    setErrors((prev) => ({ ...prev, ...found }));
    setIsPasswordTouched(true);
    setIsPasswordConfirmTouched(true);
  };

  const checkLoginId = async () => {
    const loginIdError = getLoginIdError(values.loginId);
    if (loginIdError) {
      setError('loginId', loginIdError);
      setIsAbleId(false);
      return;
    }

    let isDuplicated: boolean;
    try {
      isDuplicated = await checkDuplicateId(values.loginId);
    } catch (error) {
      // 확인 요청 실패를 "사용 가능"으로 오판하지 않는다. 실패는 실패로 보여주고 다음 단계로 못 가게 막는다.
      setError('loginId', getApiErrorMessage(error, '아이디를 확인하지 못했습니다. 잠시 후 다시 시도해 주세요.'));
      setIsAbleId(false);
      return;
    }

    if (isDuplicated) {
      setError('loginId', '이미 쓰고 있는 아이디입니다.');
      setIsAbleId(false);
      return;
    }

    setError('loginId', '');
    setIsAbleId(true);
  };

  const sendCode = async () => {
    if (isVerified) return;

    const found = findFieldErrors();
    if (!values.email.trim()) found.email = '학교 이메일을 입력해 주세요.';
    if (hasErrors(found)) {
      showErrors(found);
      return;
    }

    const result = await sendVerifyMail(values.email);
    if (result !== true) {
      setError('email', result);
      setIsCodeSent(false);
      return;
    }

    setError('email', '');
    setIsCodeSent(true);
  };

  const checkCode = async () => {
    if (!values.code.trim()) {
      setError('code', '메일로 받은 인증코드를 입력해 주세요.');
      return;
    }

    const response = await verifyUser(values.email, values.code);
    if (!response.isVerify) {
      setError('code', response.errorMessage);
      return;
    }

    setErrors((prev) => ({ ...prev, email: '', code: '' }));
    setIsVerified(true);
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const found = findFieldErrors();
    if (!isVerified) found.email = '학교 메일 인증을 마쳐 주세요.';
    if (!isConsentChecked) found.form = '만 14세 이상 확인과 개인정보 수집·이용 동의가 필요합니다.';
    if (hasErrors(found)) {
      showErrors(found);
      return;
    }

    setIsSubmitting(true);
    const result = await registerUser(values.loginId, values.password, values.name, values.email);
    setIsSubmitting(false);
    if (result !== true) {
      // 이메일을 바꿔 다시 인증할 수 있게 인증 상태를 푼다. 인증된 이메일 칸은 읽기 전용이다
      setIsVerified(false);
      setIsCodeSent(false);
      setError('form', result);
      return;
    }

    localStorage.setItem('isLoggedIn', 'true');
    navigate(USER_ROUTES.HOME);
  };

  const runOnEnter = (action: () => void) => (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter' || event.nativeEvent.isComposing) return;
    event.preventDefault();
    action();
  };

  const getEmailButtonLabel = () => {
    if (isVerified) return '인증 완료';
    if (isCodeSent) return '다시 받기';
    return '인증코드 받기';
  };

  const passwordLiveError = isPasswordTouched ? passwordRuleError : '';
  const passwordConfirmLiveError = isPasswordConfirmTouched && isPasswordMismatch ? PASSWORD_MISMATCH_MESSAGE : '';
  const loginIdSuccess = isAbleId ? '사용할 수 있는 아이디입니다.' : '';
  const emailSuccess = isVerified ? '인증되었습니다.' : '';
  const emailHelp = isCodeSent ? REGISTER_HELP.CODE_SENT : REGISTER_HELP.EMAIL;

  const notes = {
    name: pickNote(errors.name, '', ''),
    loginId: pickNote(errors.loginId, loginIdSuccess, REGISTER_HELP.LOGIN_ID),
    password: pickNote(errors.password || passwordLiveError, '', REGISTER_HELP.PASSWORD),
    passwordConfirm: pickNote(errors.passwordConfirm || passwordConfirmLiveError, '', ''),
    email: pickNote(errors.email, emailSuccess, emailHelp),
    code: pickNote(errors.code, '', ''),
  };

  return {
    values,
    notes,
    formError: errors.form ?? '',
    changeValue,
    touchPassword: () => setIsPasswordTouched(true),
    touchPasswordConfirm: () => setIsPasswordConfirmTouched(true),
    checkLoginId,
    sendCode,
    checkCode,
    submit,
    runOnEnter,
    emailButtonLabel: getEmailButtonLabel(),
    isCodeSent,
    isVerified,
    isSubmitting,
    isAgeConfirmed,
    setIsAgeConfirmed,
    isPrivacyConsented,
    setIsPrivacyConsented,
    isConsentChecked,
  };
}

export default useRegisterForm;
