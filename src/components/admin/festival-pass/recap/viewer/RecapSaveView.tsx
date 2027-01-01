import styled from '@emotion/styled';
import { RiPlayFill } from '@remixicon/react';
import type { ReadyRecap, RecapPoster } from '@@types/festivalPass';
import useEscapeKey from '@hooks/common/useEscapeKey';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { formatPosterCount, getNicknameCardDownload, getPosterUrl, getVideoDownload } from '@utils/recap';
import DownloadButton from './DownloadButton';
import RecapPhoneCard from './RecapPhoneCard';
import RecapPreviewVideo from './RecapPreviewVideo';
import RecapSaveCard from './RecapSaveCard';
import ViewerButton from './ViewerButton';
import ViewerHeader from './ViewerHeader';

const BUTTON = { width: 264, height: 48, variant: 'slate' } as const;

const Container = styled.div`
  min-height: 100%;
  box-sizing: border-box;
  background: ${FestivalPassColor.DARK};
  color: ${Color.WHITE};
  ${colFlex()}
`;

const Content = styled.main`
  --recap-media-height: clamp(320px, calc(100vh - 373px), 469px);
  margin: 0 auto;
  padding: 16px 40px 40px;
  gap: 36px;
  ${colFlex()}
`;

const Title = styled.h2`
  margin: 0;
  font-size: 38px;
  line-height: 1.25;
`;

const Cards = styled.div`
  gap: 24px;
  ${rowFlex()}
`;

const ReplayButton = styled.button`
  position: relative;
  height: 100%;
  aspect-ratio: 9 / 16;
  padding: 0;
  overflow: hidden;
  border: none;
  border-radius: 16px;
  background: none;
  cursor: pointer;
`;

const PlayBadge = styled.span`
  position: absolute;
  top: calc(50% - 32px);
  left: calc(50% - 32px);
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: rgba(17, 20, 24, 0.72);
  color: ${Color.WHITE};
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const PosterImage = styled.img`
  height: 100%;
  aspect-ratio: 9 / 16;
  border-radius: 16px;
`;

const NicknameCardImage = styled.img`
  max-width: 100%;
  max-height: 100%;
`;

interface RecapSaveViewProps {
  recap: ReadyRecap;
  poster: RecapPoster | undefined;
  onReplay: () => void;
  onPickPoster: () => void;
  onClose: () => void;
}

function RecapSaveView({ recap, poster, onReplay, onPickPoster, onClose }: RecapSaveViewProps) {
  const { displayName, video, posters, nicknameCardUrl, shareToken } = recap;
  useEscapeKey(onClose);

  return (
    <Container>
      <ViewerHeader leading={`${displayName} · 축제 RECAP`} onClose={onClose} />
      <Content>
        <Title>손님들에게 감사 인사를 전해 보세요</Title>
        <Cards>
          <RecapSaveCard
            name="동영상"
            note={`${video.durationSeconds}초, 소리도 나와요`}
            media={
              <ReplayButton type="button" aria-label="동영상 다시 보기" onClick={onReplay}>
                <RecapPreviewVideo url={video.url} />
                <PlayBadge>
                  <RiPlayFill size={32} />
                </PlayBadge>
              </ReplayButton>
            }
          >
            <DownloadButton {...BUTTON} aria-label="동영상 저장하기" targets={[getVideoDownload(displayName, video.url)]}>
              저장하기
            </DownloadButton>
          </RecapSaveCard>
          {poster && (
            <RecapSaveCard
              name="감사 포스터"
              note={posters.length > 1 ? `${formatPosterCount(posters.length)} 중에 고를 수 있어요` : '손님에게 보내 보세요'}
              media={<PosterImage src={getPosterUrl(poster)} alt={`감사 포스터 ${poster.kind}`} />}
            >
              <ViewerButton {...BUTTON} onClick={onPickPoster}>
                포스터 고르기
              </ViewerButton>
            </RecapSaveCard>
          )}
          {nicknameCardUrl && (
            <RecapSaveCard name="별명 카드" note="함께 고생한 운영진에게 보내 보세요" media={<NicknameCardImage src={nicknameCardUrl} alt="별명 카드" />}>
              <DownloadButton {...BUTTON} aria-label="별명 카드 저장하기" targets={[getNicknameCardDownload(displayName, nicknameCardUrl)]}>
                저장하기
              </DownloadButton>
            </RecapSaveCard>
          )}
          <RecapPhoneCard shareToken={shareToken} hasEveryItem={posters.length > 0 && nicknameCardUrl !== null} />
        </Cards>
      </Content>
    </Container>
  );
}

export default RecapSaveView;
