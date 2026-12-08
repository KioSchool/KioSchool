import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { useAtomValue } from 'jotai';
import useAdminUser from '@hooks/admin/useAdminUser';
import { adminUserAtom } from '@jotai/admin/atoms';
import AdminPrivacyConsent from './AdminPrivacyConsent';

function AdminPrivacyConsentGate() {
  const { fetchAdminUser } = useAdminUser();
  const user = useAtomValue(adminUserAtom);
  const [isUserLoaded, setIsUserLoaded] = useState(user.id !== 0);

  // 주점 화면은 사용자 정보를 따로 부르지 않아 주소로 바로 들어오면 여기서 한 번 불러야 동의 여부를 안다
  useEffect(() => {
    if (isUserLoaded) return;

    fetchAdminUser().finally(() => setIsUserLoaded(true));
  }, []);

  if (!isUserLoaded) return null;

  // 조회에 실패하면(로그인 전 등) 막지 않는다. 각 화면이 인증 오류를 처리해 로그인으로 보낸다
  if (user.privacyConsentRequired) return <AdminPrivacyConsent />;

  return <Outlet />;
}

export default AdminPrivacyConsentGate;
