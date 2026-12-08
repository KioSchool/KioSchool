import { RefObject, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { css, keyframes } from '@emotion/react';
import styled from '@emotion/styled';
import { motion, useMotionValue } from 'framer-motion';
import { ONBOARDING_GUIDE_LABEL } from '@components/admin/workspace/onboarding/onboardingData';
import { Color } from '@resources/colors';
import { isDemoTargetCovered } from '@utils/demo/demoTarget';
import { hasNewerVisibleOnboardingGuide, registerOnboardingGuide, setOnboardingGuideTargetVisible, unregisterOnboardingGuide } from '@utils/onboardingGuide';

// 모달(2000~2002) 안 버튼 위에도 떠야 하고 로딩 창(5002)보다는 아래여야 한다
const GUIDE_Z_INDEX = 2100;
const GUIDE_GAP_PX = 10;
const VIEWPORT_MARGIN_PX = 8;
const ARROW_HALF_WIDTH_PX = 6;
const ARROW_HEIGHT_PX = 6;
const ARROW_EDGE_MARGIN_PX = 12;
const BOB_DISTANCE_PX = 4;
const BOB_DURATION_S = 1.2;
// 화면을 옮기면 앱이 맨 위로 스크롤하고(useScrollToTop) 패널도 데이터를 받으며 길어지므로, 화면 밖에 잠시 머문 뒤에만 스크롤한다
const REVEAL_DELAY_MS = 400;
// 사용자가 직접 스크롤해 벗어난 것까지 되돌리지 않도록 켜진 직후에만 스크롤한다
const REVEAL_WINDOW_MS = 3000;

export type OnboardingGuidePlacement = 'top' | 'right';

type GuideSide = 'top' | 'bottom' | 'right';

interface GuidePosition {
  left: number;
  top: number;
  side: GuideSide;
}

const bobAnimation = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-${BOB_DISTANCE_PX}px); }
`;

const nudgeAnimation = keyframes`
  0%, 100% { transform: translateX(0); }
  50% { transform: translateX(-${BOB_DISTANCE_PX}px); }
`;

const Bubble = styled(motion.div)`
  position: fixed;
  left: 0;
  top: 0;
  z-index: ${GUIDE_Z_INDEX};
  pointer-events: none;
`;

const Body = styled.div<{ placement: OnboardingGuidePlacement }>`
  position: relative;
  padding: 7px 12px;
  border-radius: 8px;
  background: ${Color.KIO_ORANGE};
  color: ${Color.WHITE};
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  animation: ${bobAnimation} ${BOB_DURATION_S}s ease-in-out infinite;
  ${({ placement }) =>
    placement === 'right' &&
    css`
      animation-name: ${nudgeAnimation};
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const VerticalArrow = styled(motion.div)`
  position: absolute;
  left: 0;
  width: 0;
  height: 0;
  border-left: ${ARROW_HALF_WIDTH_PX}px solid transparent;
  border-right: ${ARROW_HALF_WIDTH_PX}px solid transparent;
`;

const ArrowDown = styled(VerticalArrow)`
  top: 100%;
  border-top: ${ARROW_HEIGHT_PX}px solid ${Color.KIO_ORANGE};
`;

const ArrowUp = styled(VerticalArrow)`
  bottom: 100%;
  border-bottom: ${ARROW_HEIGHT_PX}px solid ${Color.KIO_ORANGE};
`;

const ArrowLeft = styled(motion.div)`
  position: absolute;
  right: 100%;
  top: calc(50% - ${ARROW_HALF_WIDTH_PX}px);
  width: 0;
  height: 0;
  border-top: ${ARROW_HALF_WIDTH_PX}px solid transparent;
  border-bottom: ${ARROW_HALF_WIDTH_PX}px solid transparent;
  border-right: ${ARROW_HEIGHT_PX}px solid ${Color.KIO_ORANGE};
`;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function getVerticalPosition(rect: DOMRect, width: number, height: number): GuidePosition {
  const left = clamp(rect.left + rect.width / 2 - width / 2, VIEWPORT_MARGIN_PX, window.innerWidth - width - VIEWPORT_MARGIN_PX);
  const aboveTop = rect.top - height - GUIDE_GAP_PX;
  if (aboveTop >= VIEWPORT_MARGIN_PX) return { left, top: aboveTop, side: 'top' };

  return { left, top: rect.bottom + GUIDE_GAP_PX, side: 'bottom' };
}

function getRightPosition(rect: DOMRect, width: number, height: number): GuidePosition | null {
  const left = rect.right + GUIDE_GAP_PX;
  if (left + width > window.innerWidth - VIEWPORT_MARGIN_PX) return null;

  return { left, top: rect.top + rect.height / 2 - height / 2, side: 'right' };
}

function getGuidePosition(rect: DOMRect, bubble: HTMLElement, placement: OnboardingGuidePlacement): GuidePosition {
  const width = bubble.offsetWidth;
  const height = bubble.offsetHeight;
  if (placement === 'right') return getRightPosition(rect, width, height) ?? getVerticalPosition(rect, width, height);

  return getVerticalPosition(rect, width, height);
}

// 말풍선이 화면 가장자리에 걸려 밀려나도 꼬리는 대상 가운데를 가리킨다
function getArrowX(rect: DOMRect, bubble: HTMLElement, bubbleLeft: number) {
  const targetCenterX = rect.left + rect.width / 2;

  return clamp(targetCenterX - bubbleLeft - ARROW_HALF_WIDTH_PX, ARROW_EDGE_MARGIN_PX, bubble.offsetWidth - ARROW_EDGE_MARGIN_PX - ARROW_HALF_WIDTH_PX * 2);
}

function isOutsideViewport(rect: DOMRect) {
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  return centerX < 0 || centerY < 0 || centerX > window.innerWidth || centerY > window.innerHeight;
}

function isTargetVisible(target: HTMLElement, rect: DOMRect) {
  if (rect.width === 0 || rect.height === 0) return false;
  if (isOutsideViewport(rect)) return false;

  return !isDemoTargetCovered(target);
}

interface OnboardingActionGuideProps {
  targetRef: RefObject<HTMLElement>;
  active: boolean;
  label?: string;
  placement?: OnboardingGuidePlacement;
}

/** 온보딩에서 다음에 누를 곳 옆에 말풍선을 띄운다. 대상은 스크롤·사이드바·모달로 움직이거나 가려지므로 매 프레임 다시 잰다 */
function OnboardingActionGuide({ targetRef, active, label = ONBOARDING_GUIDE_LABEL.DEFAULT, placement = 'top' }: OnboardingActionGuideProps) {
  const bubbleRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const opacity = useMotionValue(0);
  const arrowX = useMotionValue(0);
  const arrowDownOpacity = useMotionValue(0);
  const arrowUpOpacity = useMotionValue(0);
  const arrowLeftOpacity = useMotionValue(0);

  useEffect(() => {
    opacity.set(0);
    if (!active) return undefined;

    const id = registerOnboardingGuide();
    const activatedAt = performance.now();
    let frame = 0;
    let hasRevealed = false;
    let outsideSince = 0;
    const update = () => {
      frame = requestAnimationFrame(update);
      const target = targetRef.current;
      const bubble = bubbleRef.current;
      const rect = target?.getBoundingClientRect();
      const isVisible = Boolean(target && rect && isTargetVisible(target, rect));
      setOnboardingGuideTargetVisible(id, isVisible);

      // 테이블 상세 아래 버튼처럼 화면 밖에 있으면 말풍선도 못 보므로 보이는 곳까지 한 번 스크롤한다
      const now = performance.now();
      const isOutside = Boolean(rect && rect.width > 0 && isOutsideViewport(rect));
      if (!isOutside) outsideSince = 0;
      if (isOutside && outsideSince === 0) outsideSince = now;
      const canReveal = !hasRevealed && now - activatedAt < REVEAL_WINDOW_MS && isOutside && now - outsideSince > REVEAL_DELAY_MS;
      if (canReveal && target && !hasNewerVisibleOnboardingGuide(id)) {
        hasRevealed = true;
        target.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }

      if (!rect || !bubble || !isVisible || hasNewerVisibleOnboardingGuide(id)) {
        opacity.set(0);
        return;
      }

      const position = getGuidePosition(rect, bubble, placement);
      x.set(position.left);
      y.set(position.top);
      arrowX.set(getArrowX(rect, bubble, position.left));
      arrowDownOpacity.set(Number(position.side === 'top'));
      arrowUpOpacity.set(Number(position.side === 'bottom'));
      arrowLeftOpacity.set(Number(position.side === 'right'));
      opacity.set(1);
    };

    update();
    return () => {
      cancelAnimationFrame(frame);
      unregisterOnboardingGuide(id);
    };
  }, [active, placement, targetRef, x, y, opacity, arrowX, arrowDownOpacity, arrowUpOpacity, arrowLeftOpacity]);

  if (!active) return null;

  return createPortal(
    <Bubble ref={bubbleRef} aria-hidden="true" style={{ x, y, opacity }}>
      <Body placement={placement}>
        {label}
        <ArrowDown style={{ x: arrowX, opacity: arrowDownOpacity }} />
        <ArrowUp style={{ x: arrowX, opacity: arrowUpOpacity }} />
        <ArrowLeft style={{ opacity: arrowLeftOpacity }} />
      </Body>
    </Bubble>,
    document.body,
  );
}

export default OnboardingActionGuide;
