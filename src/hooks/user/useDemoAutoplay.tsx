import { RefObject, useEffect, useRef, useState } from 'react';
import { useMotionValue } from 'framer-motion';
import { DemoPlayScene } from '@constants/data/demo/demoMobileScenes';
import { runDemoPlayEvent } from '@utils/demo/demoTarget';

const TICK_MS = 100;
const MS_PER_SECOND = 1000;

const getCutIndex = (scene: DemoPlayScene, elapsedMs: number) => scene.cuts.reduce((found, cut, index) => (elapsedMs >= cut.atMs ? index : found), 0);

/** 재생 장면을 처음부터 돌린다. runId가 바뀌면(다시 보기) 0초부터 다시, 멈춰 두면 그 자리에서 기다린다 */
function useDemoAutoplay(scene: DemoPlayScene, rootRef: RefObject<HTMLElement>, runId: number) {
  const [cutIndex, setCutIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const progress = useMotionValue(0);
  const elapsedRef = useRef(0);
  const firedEventsRef = useRef(new Set<number>());

  useEffect(() => {
    elapsedRef.current = 0;
    firedEventsRef.current = new Set();
    progress.set(0);
    setCutIndex(0);
    setIsDone(false);
    setIsPaused(false);
    setElapsedSeconds(0);
  }, [scene, runId, progress]);

  useEffect(() => {
    if (isPaused || isDone) return undefined;
    let lastTick = performance.now();

    const timer = window.setInterval(() => {
      const now = performance.now();
      const elapsedMs = Math.min(scene.durationMs, elapsedRef.current + now - lastTick);
      lastTick = now;
      elapsedRef.current = elapsedMs;
      scene.events.forEach((event, index) => {
        if (firedEventsRef.current.has(index) || elapsedMs < event.atMs) return;
        firedEventsRef.current.add(index);
        runDemoPlayEvent(rootRef.current, event);
      });
      progress.set(elapsedMs / scene.durationMs);
      setCutIndex(getCutIndex(scene, elapsedMs));
      setElapsedSeconds(Math.floor(elapsedMs / MS_PER_SECOND));
      if (elapsedMs >= scene.durationMs) setIsDone(true);
    }, TICK_MS);

    return () => window.clearInterval(timer);
  }, [scene, rootRef, runId, isPaused, isDone, progress]);

  const togglePause = () => {
    if (isDone) return;
    setIsPaused((paused) => !paused);
  };

  return { cut: scene.cuts[cutIndex], isDone, isPaused, togglePause, progress, elapsedSeconds };
}

export default useDemoAutoplay;
