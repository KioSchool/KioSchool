import { useEffect, useState } from 'react';
import styled from '@emotion/styled';
import { RiPlayFill } from '@remixicon/react';
import { motion, useMotionValue } from 'framer-motion';
import { LandingColor } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

const TICK_MS = 250;
const MS_PER_SECOND = 1000;
const SECONDS_PER_MINUTE = 60;

const formatPlayTime = (ms: number) => {
  const seconds = Math.floor(ms / MS_PER_SECOND);
  return `${Math.floor(seconds / SECONDS_PER_MINUTE)}:${String(seconds % SECONDS_PER_MINUTE).padStart(2, '0')}`;
};

const Row = styled.div`
  flex: none;
  gap: 10px;
  ${rowFlex({ align: 'center' })}
`;

const PlayMark = styled.span`
  flex: none;
  width: 24px;
  height: 24px;
  border-radius: 12px;
  background: ${LandingColor.DARK_SURFACE};
  color: #ffffff;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const Track = styled.div`
  position: relative;
  flex: 1;
  height: 4px;
  overflow: hidden;
  border-radius: 2px;
  background: ${LandingColor.DARK_LINE};
`;

const Fill = styled(motion.div)`
  position: absolute;
  inset: 0;
  border-radius: 2px;
  background: ${LandingColor.ACCENT};
  transform-origin: left center;
  transition: transform ${TICK_MS}ms linear;
`;

const Time = styled.span`
  flex: none;
  font-size: 12px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: ${LandingColor.DARK_CAPTION};
`;

interface DemoMobilePlayBarProps {
  durationMs: number;
}

function DemoMobilePlayBar({ durationMs }: DemoMobilePlayBarProps) {
  const progress = useMotionValue(0);
  const [elapsedMs, setElapsedMs] = useState(0);

  useEffect(() => {
    const startedAt = performance.now();
    const timer = window.setInterval(() => {
      const elapsed = Math.min(performance.now() - startedAt, durationMs);
      progress.set(elapsed / durationMs);
      setElapsedMs(Math.floor(elapsed / MS_PER_SECOND) * MS_PER_SECOND);
      if (elapsed >= durationMs) window.clearInterval(timer);
    }, TICK_MS);
    return () => window.clearInterval(timer);
  }, [durationMs, progress]);

  return (
    <Row>
      <PlayMark aria-hidden="true">
        <RiPlayFill size={14} />
      </PlayMark>
      <Track>
        <Fill style={{ scaleX: progress }} />
      </Track>
      <Time>
        {formatPlayTime(elapsedMs)} / {formatPlayTime(durationMs)}
      </Time>
    </Row>
  );
}

export default DemoMobilePlayBar;
