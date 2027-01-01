import { useEffect, useRef } from 'react';
import styled from '@emotion/styled';
import * as Sentry from '@sentry/react';

const ENTRANCE_SECONDS = 1.1;
// 자동 재생이 막혔을 때와 재생이 시작되기 전에 멈췄을 때 난다. 뒤에 깔린 그림이 보여서 알리지 않는다
const EXPECTED_PLAY_ERRORS = ['NotAllowedError', 'AbortError'];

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
  const isErrorReportedRef = useRef(false);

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
    if (video.ended) return;

    video.play().catch((error: Error) => {
      // 장면이 돌아올 때마다 다시 틀어서 같은 오류를 한 번만 남긴다
      if (EXPECTED_PLAY_ERRORS.includes(error.name) || isErrorReportedRef.current) return;
      isErrorReportedRef.current = true;
      Sentry.captureException(error, { extra: { src } });
    });
  }, [isActive, isPaused, src]);

  return <Video ref={videoRef} src={src} isActive={isActive} muted playsInline preload="auto" onTimeUpdate={pauseAfterEntrance} />;
}

export default RecapSceneVideo;
