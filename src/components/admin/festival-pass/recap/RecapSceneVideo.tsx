import { useEffect, useRef } from 'react';
import styled from '@emotion/styled';

const ENTRANCE_SECONDS = 1.1;

const Video = styled.video<{ isActive: boolean }>`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  visibility: ${({ isActive }) => (isActive ? 'visible' : 'hidden')};
`;

interface RecapSceneVideoProps {
  src: string;
  isActive: boolean;
  isPaused: boolean;
}

/** 장면이 돌아올 때 바로 처음부터 틀 수 있도록 보이지 않을 때도 그려 두고 미리 받는다. */
function RecapSceneVideo({ src, isActive, isPaused }: RecapSceneVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  // 등장하기 전에 멈추면 빈 배경만 보여서 등장이 끝난 뒤에 멈춘다
  const pauseAfterEntrance = () => {
    const video = videoRef.current;
    if (video && isPaused && video.currentTime >= ENTRANCE_SECONDS) video.pause();
  };

  useEffect(() => {
    if (videoRef.current && isActive) videoRef.current.currentTime = 0;
  }, [isActive]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!isActive) {
      video.pause();
      return;
    }
    if (isPaused && video.currentTime >= ENTRANCE_SECONDS) {
      video.pause();
      return;
    }
    // 절전 모드처럼 자동 재생이 막히면 뒤에 깔린 그림이 보인다
    if (!video.ended) video.play().catch(() => undefined);
  }, [isActive, isPaused]);

  return <Video ref={videoRef} src={src} isActive={isActive} muted playsInline preload="auto" onTimeUpdate={pauseAfterEntrance} />;
}

export default RecapSceneVideo;
