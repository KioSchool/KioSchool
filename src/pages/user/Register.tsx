import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from '@emotion/styled';
import { colFlex } from '@styles/flexStyles';
import useRegister from '@hooks/user/useRegister';
import { getApiErrorMessage } from '@utils/apiError';
import AppContainer from '@components/common/container/AppContainer';
import NewAppInput from '@components/common/input/NewAppInput';
import NewCommonButton from '@components/common/button/NewCommonButton';
import { Color } from '@resources/colors';
import LinkLabel from '@components/common/label/LinkLabel';
import LegalLinks from '@components/common/footer/LegalLinks';
import PrivacyConsentFields from '@components/common/privacy/PrivacyConsentFields';
import { USER_ROUTES } from '@constants/routes';
import { REGISTER_PRIVACY_REFUSAL_NOTICE } from '@constants/data/privacyConsentData';

const FormContainer = styled.form`
  flex-wrap: wrap;
  gap: 14px;
  ${colFlex({ justify: 'center', align: 'center' })}
`;

const PasswordContainer = styled.div``;

const RegisterLegalLinks = styled(LegalLinks)`
  margin-top: 32px;
`;

const EmailContainer = styled.div`
  width: 100%;
  flex-wrap: wrap;
  gap: 12px;
  ${colFlex({ justify: 'center', align: 'center' })}
`;

const ErrorMessageContainer = styled.div`
  width: 100%;
  height: 20px;
  ${colFlex({ justify: 'center', align: 'center' })};
`;

const ErrorMessage = styled.div`
  font-size: 13px;
  font-weight: 500;
  color: ${Color.KIO_ORANGE};
`;

const LoginLink = styled(LinkLabel)`
  margin-top: 20px;
`;

function Register() {
  const { checkDuplicateId, registerUser, sendVerifyMail, verifyUser } = useRegister();
  const userNameInputRef = useRef<HTMLInputElement>(null);
  const userIdInputRef = useRef<HTMLInputElement>(null);

  const [userPasswordInput, setUserPasswordInput] = useState<string>('');
  const [checkUserPasswordInput, setCheckUserPasswordInput] = useState<string>('');

  const userEmailInputRef = useRef<HTMLInputElement>(null);
  const userCodeInputRef = useRef<HTMLInputElement>(null);

  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isAbleId, setIsAbleId] = useState<boolean>(false);

  const [isAblePassword, setIsAblePassword] = useState<boolean>(false);

  const [isCodeSent, setIsCodeSent] = useState<boolean>(false);
  const [isVerified, setIsVerified] = useState<boolean>(false);

  const [isAgeConfirmed, setIsAgeConfirmed] = useState<boolean>(false);
  const [isPrivacyConsented, setIsPrivacyConsented] = useState<boolean>(false);
  const isConsentChecked = isAgeConfirmed && isPrivacyConsented;

  const navigate = useNavigate();

  const validatePassword = () => {
    setIsAblePassword(false);

    if (userPasswordInput?.includes(' ')) {
      setErrorMessage('비밀번호에 공백이 포함되어 있습니다.');
      return;
    }

    const passwordRegex = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])[a-zA-Z\d!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]{8,20}$/;
    if (userPasswordInput && !passwordRegex.test(userPasswordInput)) {
      setErrorMessage('비밀번호는 영문, 숫자, 특수문자 조합 8~20자로 입력해주세요.');
      return;
    }

    const isSamePassword = userPasswordInput === checkUserPasswordInput;
    if (!isSamePassword) {
      setErrorMessage('비밀번호가 서로 다릅니다.');
      return;
    }

    setErrorMessage('');
    setIsAblePassword(true);
  };

  useEffect(() => {
    if (userPasswordInput || checkUserPasswordInput) {
      validatePassword();
    } else {
      setErrorMessage('');
    }
  }, [userPasswordInput, checkUserPasswordInput]);

  const validateId = async () => {
    const userId = userIdInputRef.current?.value;

    if (userId?.includes(' ')) {
      setErrorMessage('아이디에 공백이 포함되어 있습니다.');
      return;
    }

    if (!userId) {
      setErrorMessage('아이디가 입력되지 않았습니다.');
      return;
    }

    const idRegex = /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]{4,20}$/;
    if (!idRegex.test(userId)) {
      setErrorMessage('아이디는 영문, 숫자 조합 4~20자로 입력해주세요.');
      return;
    }

    let isDuplicated: boolean;
    try {
      isDuplicated = await checkDuplicateId(userId);
    } catch (error) {
      // 확인 요청 실패를 "사용 가능"으로 오판하지 않는다. 실패는 실패로 보여주고 다음 단계로 못 가게 막는다.
      setErrorMessage(getApiErrorMessage(error, '아이디 중복 확인에 실패했습니다. 잠시 후 다시 시도해 주세요.'));
      setIsAbleId(false);
      return;
    }

    if (isDuplicated) {
      setErrorMessage('이미 사용중인 ID입니다.');
      setIsAbleId(false);
      return;
    }

    setErrorMessage('');
    setIsAbleId(true);
  };

  const submitHandler = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const userName = userNameInputRef.current?.value;
    const userId = userIdInputRef.current?.value;
    const password = userPasswordInput;
    const userEmail = userEmailInputRef.current?.value;

    if (!isAbleId || !userName || !userId || !password || !userEmail) {
      setErrorMessage('모두 올바르게 입력했는지 확인해주세요.');
      return;
    }

    if (!isVerified) {
      setErrorMessage('이메일 인증을 해주세요.');
      return;
    }

    if (!isConsentChecked) {
      setErrorMessage('만 14세 이상인지 확인하고 개인정보 수집·이용에 동의해 주세요.');
      return;
    }

    const registerResult = await registerUser(userId, password, userName, userEmail);
    if (registerResult !== true) {
      setIsCodeSent(false);
      setErrorMessage(registerResult);
      return;
    }

    localStorage.setItem('isLoggedIn', 'true');
    navigate(USER_ROUTES.HOME);
  };

  const sendCode = async () => {
    setErrorMessage('');
    setIsVerified(false);

    const userEmail = userEmailInputRef.current?.value;

    if (!userEmail) {
      setErrorMessage('이메일을 입력해주세요.');
      return;
    }

    if (userNameInputRef.current?.value === '') {
      setErrorMessage('이름을 입력해주세요.');
      return;
    }

    if (!isAbleId) {
      setErrorMessage('아이디 중복체크를 해주세요.');
      return;
    }

    if (!isAblePassword) {
      setErrorMessage('비밀번호를 확인해주세요.');
      return;
    }

    const emailSentResult = await sendVerifyMail(userEmail);
    if (typeof emailSentResult === 'string') {
      setErrorMessage(emailSentResult);
      setIsCodeSent(false);
      return;
    }

    setIsCodeSent(true);
  };

  const checkCode = async () => {
    const userEmail = userEmailInputRef.current?.value;
    const inputCode = userCodeInputRef.current?.value;

    if (!userEmail || !inputCode) {
      setErrorMessage('이메일 또는 입력코드가 올바른지 확인해주세요.');
      return;
    }

    const response = await verifyUser(userEmail, inputCode);

    setIsVerified(response.isVerify);
    if (!response.isVerify) {
      setErrorMessage(response.errorMessage);
    } else {
      setErrorMessage('');
    }
  };

  return (
    <AppContainer useFlex={colFlex({ justify: 'center', align: 'center' })} useTitle={false} useFullHeight={true}>
      <>
        <FormContainer id={'form'} onSubmit={submitHandler}>
          <NewAppInput label={'이름'} ref={userNameInputRef} placeholder={'이름을 입력해주세요.'} required />

          <NewAppInput
            id={'userId'}
            ref={userIdInputRef}
            onChange={() => {
              setIsAbleId(false);
            }}
            label={'아이디'}
            placeholder={'영문, 숫자 조합 4~20자'}
            buttonProps={{ text: isAbleId ? '사용 가능 ID' : 'ID 중복체크', disabled: isAbleId }}
            enterHandler={validateId}
            required
          />

          <PasswordContainer>
            <NewAppInput
              id={'userPassword'}
              label={'비밀번호'}
              placeholder={'영문, 숫자, 특수문자 조합 8~20자'}
              type={'password'}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                setUserPasswordInput(event.target.value);
              }}
              value={userPasswordInput}
              required
            />
            <NewAppInput
              id={'userPassword'}
              placeholder={'입력한 비밀번호를 똑같이 입력해주세요.'}
              type={'password'}
              value={checkUserPasswordInput}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                setCheckUserPasswordInput(event.target.value);
              }}
              required
            />
          </PasswordContainer>

          <EmailContainer className={'email-container'}>
            <NewAppInput
              type={'email'}
              id={'userEmail'}
              ref={userEmailInputRef}
              label={'이메일 주소'}
              placeholder={'인증코드를 받을 이메일을 입력해주세요.'}
              linkProps={{ text: '회원가입 가능한 이메일 확인하기', url: '/email-domains' }}
              buttonProps={{ text: isCodeSent ? '인증코드 재전송' : '인증코드 발송', type: 'button' }}
              enterHandler={sendCode}
              required
            />

            {isCodeSent && (
              <NewAppInput
                id={'code'}
                ref={userCodeInputRef}
                label={'인증코드'}
                placeholder={'인증코드를 입력해주세요.'}
                buttonProps={{ text: !isVerified ? '인증하기' : '인증완료', type: 'button', disabled: isVerified }}
                enterHandler={checkCode}
                required
              />
            )}
          </EmailContainer>
          <PrivacyConsentFields
            isAgeConfirmed={isAgeConfirmed}
            onAgeConfirmedChange={setIsAgeConfirmed}
            isPrivacyConsented={isPrivacyConsented}
            onPrivacyConsentedChange={setIsPrivacyConsented}
            refusalNotice={REGISTER_PRIVACY_REFUSAL_NOTICE}
          />
          <ErrorMessageContainer>{errorMessage && <ErrorMessage className="error-message">{errorMessage}</ErrorMessage>}</ErrorMessageContainer>
          <NewCommonButton size={'sm'} disabled={!isConsentChecked}>
            회원가입
          </NewCommonButton>
        </FormContainer>
        <LoginLink text={'로그인하기'} href={USER_ROUTES.LOGIN} />
        <RegisterLegalLinks />
      </>
    </AppContainer>
  );
}

export default Register;
