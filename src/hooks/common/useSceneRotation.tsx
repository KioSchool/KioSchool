import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface SceneRotation {
  sceneIndex: number;
  isPaused: boolean;
  isMotionReduced: boolean;
  selectScene: (index: number) => void;
  pauseProps: { onMouseEnter: () => void; onMouseLeave: () => void };
}

/**
 * 장면마다 정한 시간만큼 보여 주고 다음 장면으로 넘어간다.
 * 마우스를 올리면 남은 시간까지 멈추고, 움직임을 끈 사용자에게는 넘기지 않는다.
 */
function useSceneRotation(durations: number[]): SceneRotation {
  const isMotionReduced = useReducedMotion() ?? false;
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const remainingRef = useRef(durations[0]);
  const duration = durations[sceneIndex];
  const sceneCount = durations.length;

  useEffect(() => {
    remainingRef.current = duration;
  }, [sceneIndex, duration]);

  useEffect(() => {
    if (isPaused || isMotionReduced || sceneCount < 2) return undefined;

    const startedAt = Date.now();
    const timer = setTimeout(() => setSceneIndex((prev) => (prev + 1) % sceneCount), remainingRef.current);
    return () => {
      clearTimeout(timer);
      remainingRef.current = Math.max(0, remainingRef.current - (Date.now() - startedAt));
    };
  }, [sceneIndex, isPaused, isMotionReduced, sceneCount, duration]);

  return {
    sceneIndex,
    isPaused,
    isMotionReduced,
    selectScene: setSceneIndex,
    pauseProps: { onMouseEnter: () => setIsPaused(true), onMouseLeave: () => setIsPaused(false) },
  };
}

export default useSceneRotation;
