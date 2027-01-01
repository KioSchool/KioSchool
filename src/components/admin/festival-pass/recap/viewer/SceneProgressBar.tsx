import styled from '@emotion/styled';
import { motion, MotionValue, useTransform } from 'framer-motion';

const Track = styled.span<{ isOnLight: boolean }>`
  flex: 1;
  height: 4px;
  overflow: hidden;
  border-radius: 2px;
  background: ${({ isOnLight }) => (isOnLight ? 'rgba(26, 26, 26, 0.32)' : 'rgba(255, 255, 255, 0.32)')};
`;

const Fill = styled(motion.span)<{ isOnLight: boolean }>`
  display: block;
  height: 100%;
  background: ${({ isOnLight }) => (isOnLight ? '#1a1a1a' : 'white')};
  transform-origin: left;
`;

interface SceneProgressBarProps {
  time: MotionValue<number>;
  range: [number, number];
  isOnLight: boolean;
}

function SceneProgressBar({ time, range, isOnLight }: SceneProgressBarProps) {
  const scaleX = useTransform(time, range, [0, 1]);

  return (
    <Track isOnLight={isOnLight}>
      <Fill isOnLight={isOnLight} style={{ scaleX }} />
    </Track>
  );
}

export default SceneProgressBar;
