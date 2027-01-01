import styled from '@emotion/styled';
import type { RecapPoster } from '@@types/festivalPass';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import { getPosterUrl } from '@utils/recap';
import ViewerSpinner from './ViewerSpinner';

const Container = styled.div`
  position: relative;
  flex-shrink: 0;
  height: clamp(420px, calc(100vh - 152px), 748px);
  aspect-ratio: 9 / 16;
  overflow: hidden;
  border-radius: 20px;
`;

const Image = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const Redrawing = styled.div`
  position: absolute;
  inset: 0;
  gap: 6px;
  background: rgba(17, 20, 24, 0.72);
  color: ${FestivalPassColor.DARK_TEXT};
  font-size: 15px;
  line-height: 1.55;
  text-align: center;
  ${colFlex({ justify: 'center', align: 'center' })}
`;

const RedrawingTitle = styled.strong`
  margin-top: 12px;
  color: ${Color.WHITE};
  font-size: 18px;
`;

interface PosterPreviewProps {
  poster: RecapPoster;
  hasOtherPosters: boolean;
}

function PosterPreview({ poster, hasOtherPosters }: PosterPreviewProps) {
  return (
    <Container>
      <Image src={getPosterUrl(poster)} alt={`${poster.kind} 포스터`} />
      {poster.redrawing && (
        <Redrawing role="status">
          <ViewerSpinner />
          <RedrawingTitle>다시 그리고 있어요</RedrawingTitle>약 1분 걸립니다.{hasOtherPosters && ' 그동안'}
          <br />
          {hasOtherPosters && '다른 포스터를 볼 수 있습니다.'}
        </Redrawing>
      )}
    </Container>
  );
}

export default PosterPreview;
