import { useEffect, useRef } from 'react';
import styled from '@emotion/styled';
import { motion, useMotionValue } from 'framer-motion';
import { DemoTarget } from '@constants/data/demo/demoMobileScenes';
import { ACTION_PULSE_DURATION_S, ACTION_PULSE_STATIC_SHADOW, actionPulseAnimation } from '@styles/actionPulseStyles';
import { findDemoTarget, isDemoTargetCovered, revealDemoTarget } from '@utils/demo/demoTarget';

const Layer = styled.div`
  position: absolute;
  inset: 0;
  z-index: 2;
  overflow: hidden;
  pointer-events: none;
`;

const Ring = styled(motion.div)`
  position: absolute;
  left: 0;
  top: 0;
  animation: ${actionPulseAnimation} ${ACTION_PULSE_DURATION_S}s ease-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    box-shadow: ${ACTION_PULSE_STATIC_SHADOW};
  }
`;

interface DemoActionPulseProps {
  target: DemoTarget | null;
  revealsTarget?: boolean;
}

const SAME_SIZE_TOLERANCE_PX = 1;
const TRANSPARENT = 'rgba(0, 0, 0, 0)';

const getRadius = (element: Element) => parseFloat(getComputedStyle(element).borderTopLeftRadius) || 0;

const isSameSize = (a: DOMRect, b: DOMRect) => Math.abs(a.width - b.width) <= SAME_SIZE_TOLERANCE_PX && Math.abs(a.height - b.height) <= SAME_SIZE_TOLERANCE_PX;

// 배경 없이 아이콘만 있는 정사각형 버튼(✓ 등)은 둥글기 값이 없어도 동그랗게 감싼다
const isBareIconButton = (element: Element, rect: DOMRect) =>
  getComputedStyle(element).backgroundColor === TRANSPARENT && Math.abs(rect.width - rect.height) <= SAME_SIZE_TOLERANCE_PX;

// 누를 곳 표시가 붙은 요소는 둥글기 없는 감싸개인 경우가 많아, 크기가 같은 안쪽 요소(SVG 포함)까지 내려가 실제 모양의 둥글기를 읽는다
const getDrawnRadius = (element: HTMLElement, rect: DOMRect) => {
  let current: Element = element;
  while (getRadius(current) === 0 && current.firstElementChild && isSameSize(current.firstElementChild.getBoundingClientRect(), rect)) {
    current = current.firstElementChild;
  }
  if (getRadius(current) === 0 && isBareIconButton(element, rect)) return `${rect.width / 2}px`;
  // 줄여 그린 화면(transform: scale) 안이라 CSS 둥글기에 배율을 곱해야 화면에 보이는 모양과 맞는다
  const scale = element.offsetWidth > 0 ? rect.width / element.offsetWidth : 1;
  return `${getRadius(current) * scale}px`;
};

/** 기기 화면 위에 지금 누를 곳 둘레로 온보딩과 같은 깜빡이는 테두리를 그린다. 대상은 스크롤·화면 줄이기로 움직이므로 매 프레임 다시 잰다 */
function DemoActionPulse({ target, revealsTarget = false }: DemoActionPulseProps) {
  const layerRef = useRef<HTMLDivElement>(null);
  const opacity = useMotionValue(0);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const width = useMotionValue(0);
  const height = useMotionValue(0);
  const borderRadius = useMotionValue('0px');

  useEffect(() => {
    opacity.set(0);
    if (!target) return undefined;

    let frame = 0;
    let hasRevealed = !revealsTarget;
    const update = () => {
      frame = requestAnimationFrame(update);
      const layer = layerRef.current;
      const element = layer?.parentElement && findDemoTarget(layer.parentElement, target);
      if (!layer || !element) {
        opacity.set(0);
        return;
      }
      if (!hasRevealed) {
        hasRevealed = true;
        revealDemoTarget(element);
      }

      const rect = element.getBoundingClientRect();
      const area = layer.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const isInside = rect.width > 0 && centerX >= area.left && centerX <= area.right && centerY >= area.top && centerY <= area.bottom;
      if (!isInside || isDemoTargetCovered(element)) {
        opacity.set(0);
        return;
      }

      x.set(rect.left - area.left);
      y.set(rect.top - area.top);
      width.set(rect.width);
      height.set(rect.height);
      borderRadius.set(getDrawnRadius(element, rect));
      opacity.set(1);
    };

    update();
    return () => cancelAnimationFrame(frame);
  }, [target, revealsTarget, opacity, x, y, width, height, borderRadius]);

  return (
    <Layer ref={layerRef} aria-hidden="true">
      <Ring data-demo-pulse style={{ x, y, width, height, borderRadius, opacity }} />
    </Layer>
  );
}

export default DemoActionPulse;
