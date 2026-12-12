import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useRegister from '@hooks/user/useRegister';
import { getApiErrorMessage, isApiErrorCode } from '@utils/apiError';
import { PASSWORD_MISMATCH_MESSAGE, PASSWORD_RULE_HELP, getPasswordRuleError, hasAuthErrors, pickAuthNote } from '@utils/authValidation';
import { isPrivacyConsentComplete } from '@utils/privacyConsent';
import { USER_ROUTES } from '@constants/routes';
import { API_ERROR_CODES } from '@constants/errorCodes';
import { EMPTY_PRIVACY_CONSENT } from '@constants/data/privacyConsentData';

type RegisterValueKey = 'name' | 'loginId' | 'password' | 'passwordConfirm' | 'email' | 'code';
type RegisterErrorKey = RegisterValueKey | 'form';
type RegisterErrors = Partial<Record<RegisterErrorKey, string>>;

const INITIAL_VALUES: Record<RegisterValueKey, string> = { name: '', loginId: '', password: '', passwordConfirm: '', email: '', code: '' };

const LOGIN_ID_REGEX = /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]{4,20}$/;

const REGISTER_HELP = {
  LOGIN_ID: '영문, 숫자를 섞어 4~20자',
  EMAIL: '학교 메일로만 가입할 수 있습니다.',
  CODE_SENT: '인증코드를 보냈습니다. 안 오면 스팸함을 확인해 주세요.',
} as const;

const DUPLICATE_LOGIN_ID_MESSAGE = '이미 쓰고 있는 아이디입니다.';

function getLoginIdError(loginId: string): string {
  if (!loginId) return '아이디를 입력해 주세요.';
  if (loginId.includes(' ')) return '아이디에 띄어쓰기를 넣을 수 없습니다.';
  if (!LOGIN_ID_REGEX.test(loginId)) return '영문, 숫자를 섞어 4~20자로 입력해 주세요.';
  return '';
}

function getEmailFailureMessage(error: unknown): string {
  if (isApiErrorCode(error, API_ERROR_CODES.DUPLICATE_EMAIL)) return '이미 가입된 이메일입니다.';
  return '메일 인증을 다시 해 주세요.';
}

function useRegisterForm() {
  const { checkDuplicateId, registerUser, sendVerifyMail, verifyUser } = useRegister();
  const navigate = useNavigate();

  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [isPasswordTouched, setIsPasswordTouched] = useState(false);
  const [isPasswordConfirmTouched, setIsPasswordConfirmTouched] = useState(false);
  const [checkedLoginId, setCheckedLoginId] = useState('');
  const latestLoginId = useRef('');
  const [isSendingCode, setIsSendingCode] = useState(false);
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [consent, setConsent] = useState(EMPTY_PRIVACY_CONSENT);

  const isAbleId = checkedLoginId !== '' && checkedLoginId === values.loginId;
  const isConsentChecked = isPrivacyConsentComplete(consent);

  const passwordRuleError = getPasswordRuleError(values.password);
  const isPasswordMismatch = values.passwordConfirm !== '' && values.password !== values.passwordConfirm;

  const setError = (key: RegisterErrorKey, message: string) => {
    setErrors((prev) => ({ ...prev, [key]: message }));
  };

  const changeValue = (key: RegisterValueKey) => (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      const next = { ...prev, [key]: '', form: '' };
      if (key === 'password') next.passwordConfirm = '';
      return next;
    });
    if (key === 'loginId') latestLoginId.current = value;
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
    const { loginId } = values;
    const loginIdError = getLoginIdError(loginId);
    if (loginIdError) {
      setError('loginId', loginIdError);
      return;
    }

    let isDuplicated: boolean;
    try {
      isDuplicated = await checkDuplicateId(loginId);
    } catch (error) {
      if (latestLoginId.current !== loginId) return;
      // 확인 요청 실패를 "사용 가능"으로 오판하지 않는다. 실패는 실패로 보여주고 다음 단계로 못 가게 막는다.
      setError('loginId', getApiErrorMessage(error, '아이디를 확인하지 못했습니다. 잠시 후 다시 시도해 주세요.'));
      return;
    }

    // 응답을 기다리는 동안 아이디를 고쳤으면 이전 값의 결과는 버린다
    if (latestLoginId.current !== loginId) return;

    if (isDuplicated) {
      setError('loginId', DUPLICATE_LOGIN_ID_MESSAGE);
      return;
    }

    setError('loginId', '');
    setCheckedLoginId(loginId);
  };

  const sendCode = async () => {
    if (isVerified || isSendingCode) return;

    const found = findFieldErrors();
    if (!values.email.trim()) found.email = '학교 이메일을 입력해 주세요.';
    if (hasAuthErrors(found)) {
      showErrors(found);
      return;
    }

    setIsSendingCode(true);
    const result = await sendVerifyMail(values.email);
    setIsSendingCode(false);
    if (result !== true) {
      setError('email', result);
      setIsCodeSent(false);
      return;
    }

    // 다시 보내면 서버가 코드를 새로 만들어 앞의 코드와 그 오류는 의미가 없다
    setValues((prev) => ({ ...prev, code: '' }));
    setErrors((prev) => ({ ...prev, email: '', code: '' }));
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

  const showRegisterFailure = (error: unknown) => {
    // 서버는 아이디를 메일 인증보다 먼저 검사하고, 아이디 때문에 실패하면 메일 인증 기록은 그대로 둔다
    if (isApiErrorCode(error, API_ERROR_CODES.DUPLICATE_LOGIN_ID)) {
      setCheckedLoginId('');
      setError('loginId', DUPLICATE_LOGIN_ID_MESSAGE);
      return;
    }

    if (isApiErrorCode(error, API_ERROR_CODES.DUPLICATE_EMAIL, API_ERROR_CODES.EMAIL_NOT_VERIFIED)) {
      // 인증된 이메일 칸은 읽기 전용이라, 이메일을 바꾸거나 다시 인증할 수 있게 인증 상태를 푼다
      setIsVerified(false);
      setIsCodeSent(false);
      setError('email', getEmailFailureMessage(error));
      return;
    }

    setError('form', getApiErrorMessage(error, '회원가입하지 못했습니다. 잠시 후 다시 시도해 주세요.'));
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const found = findFieldErrors();
    if (!isVerified) found.email = '학교 메일 인증을 마쳐 주세요.';
    if (!isConsentChecked) found.form = '만 14세 이상 확인과 개인정보 수집·이용 동의가 필요합니다.';
    if (hasAuthErrors(found)) {
      showErrors(found);
      return;
    }

    setIsSubmitting(true);
    try {
      await registerUser(values.loginId, values.password, values.name, values.email, consent);
    } catch (error) {
      setIsSubmitting(false);
      showRegisterFailure(error);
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
    if (isSendingCode) return '보내는 중…';
    if (isCodeSent) return '다시 받기';
    return '인증코드 받기';
  };

  const passwordLiveError = isPasswordTouched ? passwordRuleError : '';
  const passwordConfirmLiveError = isPasswordConfirmTouched && isPasswordMismatch ? PASSWORD_MISMATCH_MESSAGE : '';
  const loginIdSuccess = isAbleId ? '사용할 수 있는 아이디입니다.' : '';
  const emailSuccess = isVerified ? '인증되었습니다.' : '';
  const emailHelp = isCodeSent ? REGISTER_HELP.CODE_SENT : REGISTER_HELP.EMAIL;

  const notes = {
    name: pickAuthNote(errors.name, '', ''),
    loginId: pickAuthNote(errors.loginId, loginIdSuccess, REGISTER_HELP.LOGIN_ID),
    password: pickAuthNote(errors.password || passwordLiveError, '', PASSWORD_RULE_HELP),
    passwordConfirm: pickAuthNote(errors.passwordConfirm || passwordConfirmLiveError, '', ''),
    email: pickAuthNote(errors.email, emailSuccess, emailHelp),
    code: pickAuthNote(errors.code, '', ''),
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
    isSendingCode,
    isCodeSent,
    isVerified,
    isSubmitting,
    consent,
    changeConsent: setConsent,
    isConsentChecked,
  };
}

export default useRegisterForm;
