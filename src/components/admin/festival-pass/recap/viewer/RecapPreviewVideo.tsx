import styled from '@emotion/styled';
import { RECAP_PREVIEW_SECONDS } from '@constants/festivalPass';

const Video = styled.video`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
`;

interface RecapPreviewVideoProps {
  url: string;
}

/** 표지 그림이 따로 없어서 동영상의 한 장면을 멈춘 채로 보여 준다 */
function RecapPreviewVideo({ url }: RecapPreviewVideoProps) {
  return <Video src={`${url}#t=${RECAP_PREVIEW_SECONDS}`} preload="metadata" muted playsInline tabIndex={-1} aria-hidden />;
}

export default RecapPreviewVideo;
