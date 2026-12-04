import { Link } from 'react-router-dom';
import styled from '@emotion/styled';
import { ADMIN_ROUTES } from '@constants/routes';
import { Color } from '@resources/colors';

const Notice = styled.p`
  margin: 0;
`;

const MyInfoLink = styled(Link)`
  color: ${Color.TEXT_DEFAULT};
  text-decoration: underline;

  &:hover {
    color: ${Color.KIO_ORANGE};
  }
`;

function AdminWithdrawalNotice() {
  return (
    <Notice>
      동의하지 않으면 <MyInfoLink to={ADMIN_ROUTES.MY_INFO}>마이페이지</MyInfoLink>에서 탈퇴할 수 있습니다.
    </Notice>
  );
}

export default AdminWithdrawalNotice;
