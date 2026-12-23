import { RefObject, useEffect, useRef, useState } from 'react';
import { keyframes } from '@emotion/react';
import styled from '@emotion/styled';
import { motion, useMotionValue } from 'framer-motion';
import { match } from 'ts-pattern';
import { DemoTip, DemoTipSide } from '@constants/data/demo/demoMobileScenes';
import { LandingColor } from '@resources/colors';
import { DEMO_MOBILE_TIP_BUBBLE_GAP_PX as BUBBLE_GAP_PX, DEMO_MOBILE_TIP_BUBBLE_HEIGHT_PX as BUBBLE_HEIGHT_PX } from '@styles/demoMobileStyles';
import { findDemoTarget, isDemoTargetCovered, revealDemoTarget } from '@utils/demo/demoTarget';
import { DemoTextValues, fillDemoText } from '@utils/demo/demoText';

const EDGE_GUTTER_PX = 12;
const ARROW_HALF_PX = 6;
const EDGE_DOT_INSET_PX = 24;
const INSIDE_INSET_PX = 6;

const pulse = keyframes`
  0% { transform: scale(0.7); opacity: 0.9; }
  100% { transform: scale(1.25); opacity: 0; }
`;

const Layer = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1100;
  overflow: hidden;
  pointer-events: none;
`;

const Bubble = styled(motion.div)`
  position: absolute;
  left: 0;
  top: 0;
  height: ${BUBBLE_HEIGHT_PX}px;
  padding: 0 12px;
  border-radius: 8px;
  background: ${LandingColor.DARK};
  box-shadow: 0 4px 12px rgba(25, 31, 40, 0.25);
  font-size: 13px;
  font-weight: 700;
  line-height: ${BUBBLE_HEIGHT_PX}px;
  color: #ffffff;
  white-space: nowrap;
`;

const Arrow = styled(motion.div)<{ side: DemoTipSide }>`
  position: absolute;
  left: 0;
  top: 0;
  width: 0;
  height: 0;
  border-left: ${ARROW_HALF_PX}px solid transparent;
  border-right: ${ARROW_HALF_PX}px solid transparent;
  border-top: ${({ side }) => (side === 'top' ? `${ARROW_HALF_PX}px solid ${LandingColor.DARK}` : '0')};
  border-bottom: ${({ side }) => (side === 'bottom' ? `${ARROW_HALF_PX}px solid ${LandingColor.DARK}` : '0')};
`;

const DotArea = styled(motion.div)`
  position: absolute;
  left: -22px;
  top: -22px;
  width: 44px;
  height: 44px;
`;

const Halo = styled.span`
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: rgba(255, 145, 66, 0.3);
  animation: ${pulse} 1.2s ease-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Dot = styled.span`
  position: absolute;
  left: 13px;
  top: 13px;
  width: 18px;
  height: 18px;
  box-sizing: border-box;
  border: 3px solid #ffffff;
  border-radius: 50%;
  background: ${LandingColor.ACCENT};
`;

interface DemoMobileTipProps {
  tip: DemoTip;
  values: DemoTextValues;
  rootRef: RefObject<HTMLElement>;
  boundsRef: RefObject<HTMLElement>;
  revealsTarget?: boolean;
}

const getBubbleTop = (side: DemoTipSide, rect: DOMRect) =>
  match(side)
    .with('top', () => rect.top - BUBBLE_GAP_PX - BUBBLE_HEIGHT_PX)
    .with('bottom', () => rect.bottom + BUBBLE_GAP_PX)
    .with('inside', () => rect.top + INSIDE_INSET_PX)
    .exhaustive();

const getTipSide = (preferred: DemoTipSide, rect: DOMRect, area: DOMRect): DemoTipSide => {
  const roomAbove = rect.top - area.top;
  const roomBelow = area.bottom - rect.bottom;
  const needed = BUBBLE_GAP_PX + BUBBLE_HEIGHT_PX;
  if (preferred === 'top' && roomAbove < needed && roomBelow > roomAbove) return 'bottom';
  if (preferred === 'bottom' && roomBelow < needed && roomAbove > roomBelow) return 'top';
  return preferred;
};

/**
 * 가리키는 요소는 스크롤·애니메이션·화면 줄이기로 계속 움직이므로 매 프레임 위치를 다시 잰다.
 * 말풍선이 들어갈 자리가 없으면 위아래를 뒤집고, 손님 화면처럼 손으로 누르는 장면은 다른 요소에 덮인 대상을 먼저 보이게 내린다.
 */
function DemoMobileTip({ tip, values, rootRef, boundsRef, revealsTarget = false }: DemoMobileTipProps) {
  const bubbleRef = useRef<HTMLDivElement>(null);
  const [side, setSide] = useState<DemoTipSide>(tip.side);
  const opacity = useMotionValue(0);
  const bubbleX = useMotionValue(0);
  const bubbleY = useMotionValue(0);
  const arrowX = useMotionValue(0);
  const arrowY = useMotionValue(0);
  const dotX = useMotionValue(0);
  const dotY = useMotionValue(0);

  useEffect(() => {
    let frame = 0;
    let hasRevealed = !revealsTarget;
    let currentSide = tip.side;
    setSide(tip.side);

    const update = () => {
      frame = requestAnimationFrame(update);
      const root = rootRef.current;
      const bounds = boundsRef.current;
      const bubble = bubbleRef.current;
      const target = root && findDemoTarget(root, tip.target);
      if (!target || !bounds || !bubble) {
        opacity.set(0);
        return;
      }
      if (!hasRevealed) {
        hasRevealed = true;
        revealDemoTarget(target);
      }

      const rect = target.getBoundingClientRect();
      const area = bounds.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const isInside = rect.width > 0 && centerX >= area.left && centerX <= area.right && centerY >= area.top && centerY <= area.bottom;
      if (!isInside || (revealsTarget && isDemoTargetCovered(target))) {
        opacity.set(0);
        return;
      }

      const nextSide = getTipSide(tip.side, rect, area);
      if (nextSide !== currentSide) {
        currentSide = nextSide;
        setSide(nextSide);
      }
      const width = bubble.offsetWidth;
      const anchorLeft = nextSide === 'inside' ? rect.right - INSIDE_INSET_PX - width : centerX - width / 2;
      const left = Math.min(Math.max(anchorLeft, EDGE_GUTTER_PX), window.innerWidth - EDGE_GUTTER_PX - width);
      const top = getBubbleTop(nextSide, rect);
      bubbleX.set(left);
      bubbleY.set(top);
      arrowX.set(centerX - ARROW_HALF_PX);
      arrowY.set(nextSide === 'top' ? top + BUBBLE_HEIGHT_PX : top - ARROW_HALF_PX);
      dotX.set(tip.dot === 'edge' ? rect.right - EDGE_DOT_INSET_PX : centerX);
      dotY.set(centerY);
      opacity.set(1);
    };

    update();
    return () => cancelAnimationFrame(frame);
  }, [tip, revealsTarget, rootRef, boundsRef, opacity, bubbleX, bubbleY, arrowX, arrowY, dotX, dotY]);

  return (
    <Layer aria-hidden="true">
      {tip.dot !== 'none' && (
        <DotArea style={{ x: dotX, y: dotY, opacity }}>
          <Halo />
          <Dot />
        </DotArea>
      )}
      {side !== 'inside' && <Arrow side={side} style={{ x: arrowX, y: arrowY, opacity }} />}
      <Bubble ref={bubbleRef} style={{ x: bubbleX, y: bubbleY, opacity }} data-demo-tip>
        {fillDemoText(tip.label, values)}
      </Bubble>
    </Layer>
  );
}

export default DemoMobileTip;
