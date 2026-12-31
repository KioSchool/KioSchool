import { useState } from 'react';
import styled from '@emotion/styled';
import { RiArrowLeftSLine } from '@remixicon/react';
import { useAtom } from 'jotai';
import type { ReadyRecap, RecapPoster, RecapPosterChoice } from '@@types/festivalPass';
import type { RecapPosterActions } from '@hooks/admin/useRecap';
import useEscapeKey from '@hooks/common/useEscapeKey';
import { festivalPassDeclinedPostersAtom } from '@jotai/admin/festivalPassAtoms';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { formatPosterCount, getPosterDownload, getPosterUrl } from '@utils/recap';
import DownloadButton from './DownloadButton';
import PosterCompare from './PosterCompare';
import PosterGrid from './PosterGrid';
import PosterPreview from './PosterPreview';
import PosterRedrawDialog from './PosterRedrawDialog';
import PosterRedrawPrompt from './PosterRedrawPrompt';
import ViewerHeader from './ViewerHeader';

const BUTTON_HEIGHT = 52;
const BUTTON_FONT_SIZE = 16;

const Container = styled.div`
  min-height: 100%;
  box-sizing: border-box;
  background: ${FestivalPassColor.DARK};
  color: ${Color.WHITE};
  ${colFlex()}
`;

const BackButton = styled.button`
  padding: 0;
  gap: 6px;
  border: none;
  background: none;
  color: inherit;
  font-family: inherit;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  ${rowFlex({ align: 'center' })}
`;

const Content = styled.main`
  padding: 0 40px 24px;
  gap: 80px;
  ${rowFlex({ justify: 'center' })}
`;

const Picker = styled.section`
  gap: 25px;
  ${colFlex()}
`;

const Title = styled.h2`
  margin: 0;
  font-size: 30px;
  line-height: 1.37;
`;

const Buttons = styled.div`
  margin-top: 13px;
  gap: 16px;
  ${rowFlex()}
`;

const RedrawArea = styled.div`
  min-height: 24px;
  margin-top: -9px;
`;

interface PosterPickerProps extends RecapPosterActions {
  recap: ReadyRecap;
  poster: RecapPoster;
  onSelect: (posterId: number) => void;
  onBack: () => void;
  onClose: () => void;
}

function PosterPicker({ recap, poster, onSelect, onBack, onClose, redrawPoster, selectPoster }: PosterPickerProps) {
  const { displayName, posters, redrawsLeft } = recap;
  const { id, kind, originalUrl, redrawnUrl, redrawing, selected } = poster;
  const [isRedrawDialogOpen, setIsRedrawDialogOpen] = useState(false);
  const [declinedUrls, setDeclinedUrls] = useAtom(festivalPassDeclinedPostersAtom);
  useEscapeKey(onClose, !isRedrawDialogOpen);

  const isUndecided = redrawnUrl !== null && selected === 'ORIGINAL' && !declinedUrls.includes(redrawnUrl);

  const handleChoose = async (choice: RecapPosterChoice) => {
    if (choice === 'REDRAWN') await selectPoster(id, choice);
    else if (redrawnUrl) setDeclinedUrls((prev) => [...prev, redrawnUrl]);
  };

  return (
    <Container>
      <ViewerHeader
        leading={
          <BackButton type="button" onClick={onBack}>
            <RiArrowLeftSLine size={22} />
            돌아가기
          </BackButton>
        }
        onClose={onClose}
      />
      <Content>
        {isUndecided ? (
          <PosterCompare key={redrawnUrl} originalUrl={originalUrl} redrawnUrl={redrawnUrl} onChoose={handleChoose} />
        ) : (
          <PosterPreview poster={poster} hasOtherPosters={posters.length > 1} />
        )}
        <Picker>
          <Title>어떤 포스터가 마음에 드세요?</Title>
          <PosterGrid posters={posters} selectedId={id} onSelect={onSelect} />
          <Buttons>
            <DownloadButton width={256} height={BUTTON_HEIGHT} font={BUTTON_FONT_SIZE} targets={[getPosterDownload(displayName, kind, getPosterUrl(poster))]}>
              이 포스터 저장하기
            </DownloadButton>
            {posters.length > 1 && (
              <DownloadButton
                width={246}
                height={BUTTON_HEIGHT}
                font={BUTTON_FONT_SIZE}
                variant="outline"
                targets={posters.map((item) => getPosterDownload(displayName, item.kind, getPosterUrl(item)))}
              >
                {formatPosterCount(posters.length)} 모두 저장하기
              </DownloadButton>
            )}
          </Buttons>
          <RedrawArea>{!isUndecided && !redrawing && <PosterRedrawPrompt redrawsLeft={redrawsLeft} onRedraw={() => setIsRedrawDialogOpen(true)} />}</RedrawArea>
        </Picker>
      </Content>
      {isRedrawDialogOpen && (
        <PosterRedrawDialog
          posterUrl={getPosterUrl(poster)}
          posterCount={posters.length}
          redrawsLeft={redrawsLeft}
          onConfirm={() => redrawPoster(id)}
          onClose={() => setIsRedrawDialogOpen(false)}
        />
      )}
    </Container>
  );
}

export default PosterPicker;
