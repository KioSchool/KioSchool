import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { useAtomValue } from 'jotai';
import useAdminUser from '@hooks/admin/useAdminUser';
import { adminUserAtom } from '@jotai/admin/atoms';
import AdminPrivacyConsent from './AdminPrivacyConsent';

function AdminPrivacyConsentGate() {
  const { fetchAdminUser } = useAdminUser();
  const user = useAtomValue(adminUserAtom);
  const [isUserLoaded, setIsUserLoaded] = useState(false);

  // 이미 불러 둔 사용자 정보는 믿지 않는다. 같은 탭에서 세션이 끊긴 뒤 다른 운영진이 로그인해도 앞 사람 값이 남아 있다
  useEffect(() => {
    fetchAdminUser().finally(() => setIsUserLoaded(true));
  }, []);

  if (!isUserLoaded) return null;

  // 조회에 실패하면(로그인 전 등) 막지 않는다. 각 화면이 인증 오류를 처리해 로그인으로 보낸다
  if (user.privacyConsentRequired) return <AdminPrivacyConsent />;

  return <Outlet />;
}

export default AdminPrivacyConsentGate;
