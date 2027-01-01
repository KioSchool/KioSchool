import styled from '@emotion/styled';
import CardMessage from '@components/admin/festival-pass/common/CardMessage';
import PassModal from '@components/common/modal/PassModal';
import useRecap from '@hooks/admin/useRecap';
import { colFlex } from '@styles/flexStyles';
import RecapViewer from './viewer/RecapViewer';

const MODAL_WIDTH = 720;

const Content = styled.div`
  padding: 36px;
  gap: 20px;
  ${colFlex()}
`;

const Title = styled.h2`
  margin: 0;
  font-size: 22px;
`;

interface RecapModalProps {
  workspaceId: number;
  startDate: string;
  onClose: () => void;
}

function RecapModal({ workspaceId, startDate, onClose }: RecapModalProps) {
  const { recap, hasError, createRecap, redrawPoster, selectPoster } = useRecap(workspaceId, startDate);

  if (recap?.status === 'READY') {
    return <RecapViewer recap={recap} redrawPoster={redrawPoster} selectPoster={selectPoster} onClose={onClose} />;
  }

  const hasFailed = hasError || recap?.status === 'FAILED';

  return (
    <PassModal title="축제 RECAP" width={MODAL_WIDTH} onClose={onClose}>
      <Content>
        <Title>축제 RECAP</Title>
        {hasFailed && <CardMessage onRetry={createRecap}>RECAP을 만들지 못했어요.</CardMessage>}
        {!hasFailed && <CardMessage>RECAP을 만들고 있어요. 이 창을 닫아도 계속 만들어요.</CardMessage>}
      </Content>
    </PassModal>
  );
}

export default RecapModal;
