import { useEffect, useRef, useState } from 'react';
import styled from '@emotion/styled';
import { animate, useInView, useMotionValue, useMotionValueEvent } from 'framer-motion';
import SteadyDigits from './SteadyDigits';

const COUNT_UP_DURATION_SECONDS = 1.5;

const Container = styled.span`
  white-space: nowrap;
`;

// 자리는 최종 값 폭으로 잡고, 올라가는 동안 더 넓게 그려지는 숫자는 오른쪽 끝에 붙여 왼쪽으로만 넘치게 해서 옆 단위가 움직이지 않게 한다
const VisualValue = styled.span`
  position: relative;
  display: inline-block;
`;

const FinalSizer = styled.span`
  visibility: hidden;
`;

const CountingRow = styled.span`
  position: absolute;
  top: 0;
  right: 0;
`;

// 숫자를 한 칸씩 나눠 그려서, 화면 읽기 프로그램에는 최종 값을 따로 한 번만 읽힌다
const ScreenReaderValue = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`;

type CountFormat = (latest: number, target: number) => string;

const formatCount = (latest: number, target: number, format?: CountFormat) => {
  const rounded = Math.round(latest);
  if (format) return format(rounded, target);
  return rounded.toLocaleString();
};

interface CountUpValueProps {
  value: number;
  format?: CountFormat;
  className?: string;
}

function CountUpValue({ value, format, className }: CountUpValueProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);
  const [displayed, setDisplayed] = useState(() => formatCount(0, value, format));
  const [isSettled, setIsSettled] = useState(false);
  const finalText = formatCount(value, value, format);

  useMotionValueEvent(motionValue, 'change', (latest) => setDisplayed(formatCount(latest, value, format)));

  useEffect(() => {
    if (!isInView) return;
    animate(motionValue, value, { duration: COUNT_UP_DURATION_SECONDS, ease: 'easeOut', onComplete: () => setIsSettled(true) });
  }, [isInView, motionValue, value]);

  return (
    <Container ref={ref} className={className}>
      <VisualValue aria-hidden>
        <FinalSizer>{finalText}</FinalSizer>
        <CountingRow>
          <SteadyDigits text={displayed} finalText={finalText} isSettled={isSettled} />
        </CountingRow>
      </VisualValue>
      <ScreenReaderValue>{finalText}</ScreenReaderValue>
    </Container>
  );
}

export default CountUpValue;
