import { RefObject, useEffect, useState } from 'react';
import { DemoPlayScene } from '@constants/data/demo/demoMobileScenes';
import { runDemoPlayEvent } from '@utils/demo/demoTarget';

const TICK_MS = 100;

const getCutIndex = (scene: DemoPlayScene, elapsedMs: number) => scene.cuts.reduce((found, cut, index) => (elapsedMs >= cut.atMs ? index : found), 0);

/** 재생 장면을 처음부터 돌린다. runId가 바뀌면(다시 보기) 0초부터 다시 */
function useDemoAutoplay(scene: DemoPlayScene, rootRef: RefObject<HTMLElement>, runId: number) {
  const [cutIndex, setCutIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const startedAt = performance.now();
    const firedEvents = new Set<number>();
    setCutIndex(0);
    setIsDone(false);

    const timer = window.setInterval(() => {
      const elapsedMs = performance.now() - startedAt;
      scene.events.forEach((event, index) => {
        if (firedEvents.has(index) || elapsedMs < event.atMs) return;
        firedEvents.add(index);
        runDemoPlayEvent(rootRef.current, event);
      });
      setCutIndex(getCutIndex(scene, elapsedMs));
      if (elapsedMs < scene.durationMs) return;
      setIsDone(true);
      window.clearInterval(timer);
    }, TICK_MS);

    return () => window.clearInterval(timer);
  }, [scene, rootRef, runId]);

  return { cut: scene.cuts[cutIndex], isDone };
}

export default useDemoAutoplay;
