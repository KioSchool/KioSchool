import useApi from '@hooks/useApi';
import { trackEvent } from '@utils/analytics';
import { GA_EVENT } from '@constants/analytics';
import { getApiErrorMessage, isApiErrorCode } from '@utils/apiError';
import { API_ERROR_CODES } from '@constants/errorCodes';
import { PRIVACY_POLICY_EFFECTIVE_DATE } from '@constants/data/privacyPolicy';

const NOT_ALLOWED_EMAIL_DOMAIN_MESSAGE = '가입할 수 있는 학교 메일이 아닙니다. 가입 가능한 학교를 확인해 주세요.';

function useRegister() {
  const { userApi } = useApi();

  // 실패를 삼키지 않고 던진다. 이전에는 catch가 undefined를 돌려줘서 호출부가 "중복 아님 = 사용 가능"으로 오판했다.
  const checkDuplicateId = async (id: string): Promise<boolean> => {
    return userApi
      .post<boolean>('/user/duplicate', {
        id,
      })
      .then((res) => res.data);
  };

  const registerUser = async (id: string, password: string, name: string, email: string): Promise<true | string> => {
    return userApi
      .post('/register', {
        id,
        password,
        name,
        email,
        ageOver14: true,
        privacyConsent: true,
        privacyPolicyVersion: PRIVACY_POLICY_EFFECTIVE_DATE,
      })
      .then(() => {
        trackEvent(GA_EVENT.SIGN_UP, {});
        return true as const;
      })
      .catch((error) => getApiErrorMessage(error, '회원가입 실패: 알 수 없는 오류가 발생했습니다.'));
  };

  // 응답이 없는 실패(status 0)는 error.response가 undefined라 직접 접근하면 TypeError로 죽고 화면에 아무 안내도 안 남는다.
  const sendVerifyMail = async (email: string): Promise<true | string> => {
    return userApi
      .post('/user/email', {
        email,
      })
      .then(() => true as const)
      .catch((error) => {
        if (isApiErrorCode(error, API_ERROR_CODES.NOT_VERIFIED_EMAIL_DOMAIN)) {
          return NOT_ALLOWED_EMAIL_DOMAIN_MESSAGE;
        }
        return getApiErrorMessage(error, '인증 메일을 보내지 못했습니다. 잠시 후 다시 시도해 주세요.');
      });
  };

  interface VerifyUserResponse {
    isVerify: boolean;
    errorMessage: string;
  }

  const verifyUser = async (email: string, code: string): Promise<VerifyUserResponse> => {
    return userApi
      .post<boolean>('/user/verify', {
        email,
        code,
      })
      .then((res) => {
        return { isVerify: res.data, errorMessage: '인증코드가 맞지 않습니다.' };
      })
      .catch((error) => {
        return { isVerify: false, errorMessage: getApiErrorMessage(error, '이메일 인증에 실패했습니다.') };
      });
  };

  return { checkDuplicateId, registerUser, sendVerifyMail, verifyUser };
}

export default useRegister;
