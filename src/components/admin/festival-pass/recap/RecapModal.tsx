import styled from '@emotion/styled';
import CardMessage from '@components/admin/festival-pass/common/CardMessage';
import PassModal from '@components/admin/festival-pass/common/PassModal';
import useRecap from '@hooks/admin/useRecap';
import { FestivalPassColor } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';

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

const Video = styled.video`
  width: 100%;
  max-height: 60vh;
  border-radius: 14px;
  background: ${FestivalPassColor.DARK};
`;

const Posters = styled.div`
  gap: 14px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
`;

const Poster = styled.a`
  display: block;
`;

const PosterImage = styled.img`
  width: 100%;
  border-radius: 12px;
`;

interface RecapModalProps {
  workspaceId: number;
  startDate: string;
  onClose: () => void;
}

function RecapModal({ workspaceId, startDate, onClose }: RecapModalProps) {
  const { recap, hasError, createRecap } = useRecap(workspaceId, startDate);
  const hasFailed = hasError || recap?.status === 'FAILED';

  return (
    <PassModal title="축제 RECAP" width={MODAL_WIDTH} onClose={onClose}>
      <Content>
        <Title>축제 RECAP</Title>
        {hasFailed && <CardMessage onRetry={createRecap}>RECAP을 만들지 못했어요.</CardMessage>}
        {!hasFailed && recap?.status !== 'READY' && <CardMessage>RECAP을 만들고 있어요. 이 창을 닫아도 계속 만들어요.</CardMessage>}
        {recap?.status === 'READY' && recap.video && <Video src={recap.video.url} controls playsInline />}
        {recap?.status === 'READY' && (
          <Posters>
            {recap.posters.map(({ id, kind, selected, originalUrl, redrawnUrl }) => {
              const imageUrl = selected === 'REDRAWN' && redrawnUrl ? redrawnUrl : originalUrl;
              return (
                <Poster key={id} href={imageUrl} target="_blank" rel="noopener noreferrer">
                  <PosterImage src={imageUrl} alt={kind} />
                </Poster>
              );
            })}
          </Posters>
        )}
      </Content>
    </PassModal>
  );
}

export default RecapModal;
