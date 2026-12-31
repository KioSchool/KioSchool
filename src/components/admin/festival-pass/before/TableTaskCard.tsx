import styled from '@emotion/styled';
import { useNavigate } from 'react-router-dom';
import { FESTIVAL_PASS_FEATURE } from '@constants/analytics';
import { getAdminTableRealtimePath } from '@constants/routes';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import { TABLE_COUNT_GAP } from '@utils/dailySales';
import { formatManwon } from '@utils/formatNumber';
import TaskActions from './TaskActions';
import TaskHeader from './TaskHeader';

const Container = styled.div`
  flex: 1;
  min-width: 0;
  padding: 24px 26px;
  gap: 24px;
  border-radius: 16px;
  background: ${Color.WHITE};
  color: ${FestivalPassColor.TEXT};
  ${colFlex()}
`;

const TextGroup = styled.div`
  padding-bottom: 14px;
  font-size: 15px;
`;

const Amount = styled.strong`
  display: block;
  color: ${FestivalPassColor.ACCENT_TEXT};
  font-size: 40px;
  line-height: 1.4;
`;

const Rest = styled.strong`
  font-size: 18px;
`;

interface TableTaskCardProps {
  workspaceId: number;
  revenuePerExtraTable: number;
  order: number | null;
  onDismiss: () => void;
}

function TableTaskCard({ workspaceId, revenuePerExtraTable, order, onDismiss }: TableTaskCardProps) {
  const navigate = useNavigate();

  return (
    <Container>
      <TaskHeader order={order} title={order === null ? '테이블 개수와 하루 매출' : '테이블을 더 놓을 자리가 있나요?'} />
      <TextGroup>
        테이블이 {TABLE_COUNT_GAP}개 더 많은 주점은 하루에
        <Amount>{formatManwon(revenuePerExtraTable * TABLE_COUNT_GAP)}쯤</Amount>
        <Rest>더 팔았어요</Rest>
      </TextGroup>
      {order !== null && (
        <TaskActions
          feature={FESTIVAL_PASS_FEATURE.TABLE_COUNT}
          label="테이블 추가하기"
          dismissLabel="자리가 없어요"
          isPrimary
          onAction={() => navigate(getAdminTableRealtimePath(workspaceId))}
          onDismiss={onDismiss}
        />
      )}
    </Container>
  );
}

export default TableTaskCard;
