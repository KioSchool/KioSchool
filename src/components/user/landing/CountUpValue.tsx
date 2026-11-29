import { useEffect, useRef } from 'react';
import styled from '@emotion/styled';
import { animate, motion, useInView, useMotionValue, useTransform } from 'framer-motion';

const COUNT_UP_DURATION_SECONDS = 1.5;

// 올라가는 동안 글자 폭이 바뀌어 옆 단위·줄바꿈이 흔들리지 않게, 최종 값 폭을 미리 잡아 둔다
const Container = styled.span`
  display: inline-grid;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
`;

const FinalValue = styled.span`
  grid-area: 1 / 1;
  visibility: hidden;
`;

const CountingValue = styled(motion.span)`
  grid-area: 1 / 1;
  justify-self: end;
`;

const formatCount = (latest: number, format?: (latest: number) => string) => {
  const rounded = Math.round(latest);
  if (format) return format(rounded);
  return rounded.toLocaleString();
};

interface CountUpValueProps {
  value: number;
  format?: (latest: number) => string;
  className?: string;
}

function CountUpValue({ value, format, className }: CountUpValueProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);
  const displayed = useTransform(motionValue, (latest) => formatCount(latest, format));

  useEffect(() => {
    if (!isInView) return;
    animate(motionValue, value, { duration: COUNT_UP_DURATION_SECONDS, ease: 'easeOut' });
  }, [isInView, motionValue, value]);

  return (
    <Container ref={ref} className={className}>
      <FinalValue>{formatCount(value, format)}</FinalValue>
      <CountingValue>{displayed}</CountingValue>
    </Container>
  );
}

export default CountUpValue;
