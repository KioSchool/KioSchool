import styled from '@emotion/styled';
import { useAtomValue } from 'jotai';
import { Link } from 'react-router-dom';
import { getAdminFestivalPassPath } from '@constants/routes';
import { adminUserAtom } from '@jotai/admin/atoms';
import { Color } from '@resources/colors';
import { isFestivalPassActive } from '@utils/festivalPassStatus';

const Badge = styled(Link)`
  align-self: center;
  margin: -4px 0;
  padding: 5px 12px 3px;
  border-radius: 100px;
  background: ${Color.KIO_ORANGE};
  color: ${Color.WHITE};
  font-size: 13px;
  font-weight: 700;
  line-height: 20px;
  text-decoration: none;
`;

interface FestivalPassNavBadgeProps {
  workspaceId: string;
}

function FestivalPassNavBadge({ workspaceId }: FestivalPassNavBadgeProps) {
  const user = useAtomValue(adminUserAtom);
  if (!isFestivalPassActive(user)) return null;

  return <Badge to={getAdminFestivalPassPath(workspaceId)}>축제 패스</Badge>;
}

export default FestivalPassNavBadge;
