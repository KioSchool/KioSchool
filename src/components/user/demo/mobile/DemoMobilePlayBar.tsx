import styled from '@emotion/styled';
import { RiPauseFill, RiPlayFill } from '@remixicon/react';
import { MotionValue, motion } from 'framer-motion';
import { match } from 'ts-pattern';
import { LandingColor } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

const MS_PER_SECOND = 1000;
const SECONDS_PER_MINUTE = 60;

const formatPlayTime = (seconds: number) => `${Math.floor(seconds / SECONDS_PER_MINUTE)}:${String(seconds % SECONDS_PER_MINUTE).padStart(2, '0')}`;

const Row = styled.div`
  flex: none;
  gap: 10px;
  ${rowFlex({ align: 'center' })}
`;

const PauseButton = styled.button`
  flex: none;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 16px;
  background: ${LandingColor.DARK_SURFACE};
  color: #ffffff;
  cursor: pointer;
  ${rowFlex({ justify: 'center', align: 'center' })}

  &:disabled {
    color: ${LandingColor.DARK_CAPTION};
    cursor: default;
  }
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
  transition: transform 100ms linear;
`;

const Time = styled.span`
  flex: none;
  font-size: 12px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: ${LandingColor.DARK_CAPTION};
`;

interface DemoMobilePlayBarProps {
  progress: MotionValue<number>;
  elapsedSeconds: number;
  durationMs: number;
  isPaused: boolean;
  isDone: boolean;
  onTogglePause: () => void;
}

function DemoMobilePlayBar({ progress, elapsedSeconds, durationMs, isPaused, isDone, onTogglePause }: DemoMobilePlayBarProps) {
  const isPlaying = !isPaused && !isDone;

  return (
    <Row>
      <PauseButton type="button" aria-label={isPlaying ? '일시정지' : '이어서 재생'} disabled={isDone} onClick={onTogglePause}>
        {match(isPlaying)
          .with(true, () => <RiPauseFill size={16} />)
          .otherwise(() => (
            <RiPlayFill size={16} />
          ))}
      </PauseButton>
      <Track>
        <Fill style={{ scaleX: progress }} />
      </Track>
      <Time>
        {formatPlayTime(elapsedSeconds)} / {formatPlayTime(Math.round(durationMs / MS_PER_SECOND))}
      </Time>
    </Row>
  );
}

export default DemoMobilePlayBar;
