import { useEffect, useRef, useState } from 'react';
import { useAnimationFrame, useMotionValue } from 'framer-motion';
import { getSceneIndexAt, RECAP_VIDEO_SCENES } from '@components/admin/festival-pass/recap/viewer/recapVideoScenes';

const logPlayFailure = (error: Error) => {
  // 재생이 시작되기 전에 멈추거나 화면을 닫은 경우다
  if (error.name !== 'AbortError') console.error('Failed to play recap:', error);
};

/** 열리면 소리와 함께 재생하고, 스페이스바로 멈추고, 장면 단위로 옮긴다 */
function useRecapPlayback(onEnd: () => void) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const time = useMotionValue(0);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isWaiting, setIsWaiting] = useState(true);
  const [hasError, setHasError] = useState(false);

  useAnimationFrame(() => {
    const video = videoRef.current;
    // 옮긴 장면이 화면에 나오기 전에는 바탕색도 앞 장면 그대로 둔다
    if (!video || video.seeking) return;
    time.set(video.currentTime);
    setSceneIndex(getSceneIndexAt(video.currentTime));
  });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.play().catch((error) => {
      if (error.name !== 'NotAllowedError') {
        logPlayFailure(error);
        return;
      }
      // 소리가 나는 자동 재생을 막는 브라우저에서는 소리를 끄고 재생한다
      video.muted = true;
      video.play().catch(logPlayFailure);
    });
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(logPlayFailure);
    else video.pause();
  };

  const toggleMuted = () => {
    if (videoRef.current) videoRef.current.muted = !videoRef.current.muted;
  };

  const moveScene = (step: number) => {
    const video = videoRef.current;
    if (!video) return;

    const index = getSceneIndexAt(video.currentTime) + step;
    if (index >= RECAP_VIDEO_SCENES.length) onEnd();
    else video.currentTime = RECAP_VIDEO_SCENES[Math.max(0, index)].startsAt;
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code !== 'Space') return;
      // 방금 누른 버튼에 포커스가 남아 있어도 그 버튼 대신 재생과 멈춤을 바꾼다
      event.preventDefault();
      if (!event.repeat) togglePlay();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const videoProps = {
    ref: videoRef,
    onPlay: () => setIsPaused(false),
    onPause: () => setIsPaused(true),
    onVolumeChange: () => setIsMuted(videoRef.current?.muted ?? false),
    onWaiting: () => setIsWaiting(true),
    onPlaying: () => setIsWaiting(false),
    onCanPlay: () => setIsWaiting(false),
    onError: () => setHasError(true),
    onEnded: onEnd,
  };

  return {
    videoProps,
    time,
    sceneIndex,
    isPaused,
    isMuted,
    isWaiting,
    hasError,
    togglePlay,
    toggleMuted,
    showPreviousScene: () => moveScene(-1),
    showNextScene: () => moveScene(1),
  };
}

export default useRecapPlayback;
