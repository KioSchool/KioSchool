import { useState } from 'react';
import styled from '@emotion/styled';
import { Color } from '@resources/colors';
import kioCheckSearchImage from '@resources/image/order/kioCheckSearch.webp';
import kioCheckSearchVideo from '@resources/video/kio-check-search.mp4';

const Container = styled.div`
  position: relative;
  width: 104px;
  height: 144px;
  margin-bottom: 8px;
`;

const Video = styled.video`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;

  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`;

// 영상 쪽을 숨기면 사파리가 자동 재생을 시작하지 않을 수 있어, 재생될 때까지 그림으로 덮어 둔다
const CoverImage = styled.img<{ isVideoPlaying: boolean }>`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background: ${Color.WHITE};
  visibility: ${({ isVideoPlaying }) => (isVideoPlaying ? 'hidden' : 'visible')};

  @media (prefers-reduced-motion: reduce) {
    visibility: visible;
  }
`;

interface OrderWaitKioProps {
  canLoadVideo: boolean;
}

function OrderWaitKio({ canLoadVideo }: OrderWaitKioProps) {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  return (
    <Container>
      {canLoadVideo && (
        <Video autoPlay muted loop playsInline aria-hidden onPlaying={() => setIsVideoPlaying(true)} onPause={() => setIsVideoPlaying(false)}>
          <source src={kioCheckSearchVideo} type="video/mp4" media="(prefers-reduced-motion: no-preference)" />
        </Video>
      )}
      <CoverImage src={kioCheckSearchImage} alt="" isVideoPlaying={isVideoPlaying} />
    </Container>
  );
}

export default OrderWaitKio;
