import { useRef, useState } from 'react';
import styled from '@emotion/styled';
import { RiPlayFill } from '@remixicon/react';
import { RECAP_PREVIEW_SECONDS } from '@constants/festivalPass';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

const Container = styled.div`
  position: relative;
  max-width: 100%;
  height: 100%;
  aspect-ratio: 9 / 16;
  overflow: hidden;
  border-radius: 20px;
`;

const Video = styled.video`
  display: block;
  width: 100%;
  height: 100%;
`;

const PlayButton = styled.button`
  position: absolute;
  inset: 0;
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const PlayBadge = styled.span`
  width: 68px;
  height: 68px;
  border-radius: 50%;
  background: rgba(17, 20, 24, 0.72);
  color: ${Color.WHITE};
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

interface SharedRecapVideoProps {
  url: string;
}

function SharedRecapVideo({ url }: SharedRecapVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  const handlePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    video.play().catch((error) => console.error('Failed to play recap:', error));
    setHasStarted(true);
  };

  return (
    <Container>
      <Video ref={videoRef} src={`${url}#t=${RECAP_PREVIEW_SECONDS}`} preload="metadata" playsInline controls={hasStarted} />
      {!hasStarted && (
        <PlayButton type="button" aria-label="동영상 재생" onClick={handlePlay}>
          <PlayBadge>
            <RiPlayFill size={34} />
          </PlayBadge>
        </PlayButton>
      )}
    </Container>
  );
}

export default SharedRecapVideo;
