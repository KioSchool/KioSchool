import { useNavigate } from 'react-router-dom';
import useApi from '@hooks/useApi';
import { ADMIN_ROUTES } from '@constants/routes';
import { trackEvent } from '@utils/analytics';
import { GA_EVENT } from '@constants/analytics';

function useAuthentication() {
  const { userApi } = useApi();
  const navigate = useNavigate();

  const isLoggedIn = () => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('isLoggedIn') === 'true';
  };

  const logout = () => {
    return userApi
      .post('/logout')
      .then(() => {
        localStorage.setItem('isLoggedIn', 'false');
      })
      .catch(() => {
        alert('Logout Failed!');
      });
  };

  const login = (id: string, password: string, redirectTo?: string | null) => {
    return userApi.post('/login', { id, password }).then(() => {
      localStorage.setItem('isLoggedIn', 'true');
      trackEvent(GA_EVENT.LOGIN, {});
      navigate(redirectTo ?? ADMIN_ROUTES.HOME);
    });
  };

  const sendResetPasswordLink = (id: string, email: string) => {
    return userApi.post('/user/password', { id, email });
  };

  const resetPassword = (password: string, code: string) => {
    return userApi.post('/user/reset', { password, code }).then(() => {
      // 서버가 재설정과 함께 모든 기기를 로그아웃시킨다. 남은 표시 때문에 로그인 화면이 홈으로 넘기지 않게 지운다
      localStorage.setItem('isLoggedIn', 'false');
    });
  };

  return { login, logout, isLoggedIn, sendResetPasswordLink, resetPassword };
}

export default useAuthentication;
