import { RefObject, useEffect, useRef, useState } from 'react';
import { keyframes } from '@emotion/react';
import styled from '@emotion/styled';
import { DemoTip } from '@constants/data/demo/demoMobileScenes';
import { DEMO_MOBILE_SHORT_SCREEN_QUERY, DEMO_MOBILE_TIP_BUBBLE_GAP_PX, DEMO_MOBILE_TIP_BUBBLE_HEIGHT_PX } from '@styles/demoMobileStyles';
import { findDemoTarget } from '@utils/demo/demoTarget';

type SubtitlePlacement = 'top' | 'bottom';

const EDGE_PX = 10;
const CLEARANCE_PX = 8;

const appear = keyframes`
  from { opacity: 0; transform: translate(-50%, 4px); }
  to { opacity: 1; transform: translate(-50%, 0); }
`;

const Caption = styled.p<{ placement: SubtitlePlacement }>`
  position: absolute;
  left: 50%;
  top: ${({ placement }) => (placement === 'top' ? `${EDGE_PX}px` : 'auto')};
  bottom: ${({ placement }) => (placement === 'bottom' ? `${EDGE_PX}px` : 'auto')};
  z-index: 20;
  width: max-content;
  max-width: calc(100% - ${EDGE_PX * 2}px);
  margin: 0;
  padding: 8px 12px;
  box-sizing: border-box;
  border-radius: 10px;
  background: rgba(25, 31, 40, 0.86);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.45;
  color: #ffffff;
  text-align: center;
  word-break: keep-all;
  transform: translateX(-50%);
  animation: ${appear} 240ms ease-out;
  pointer-events: none;

  ${DEMO_MOBILE_SHORT_SCREEN_QUERY} {
    font-size: 13px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

interface DemoMobileSubtitleProps {
  text: string;
  tip?: DemoTip;
  rootRef: RefObject<HTMLElement>;
  boundsRef: RefObject<HTMLElement>;
}

/** 재생 화면 안쪽 아래에 뜨는 자막. 말풍선이 가리키는 곳(과 그 아래 말풍선)이 화면 아래쪽에 있으면 가리지 않게 위로 올린다 */
function DemoMobileSubtitle({ text, tip, rootRef, boundsRef }: DemoMobileSubtitleProps) {
  const captionRef = useRef<HTMLParagraphElement>(null);
  const [placement, setPlacement] = useState<SubtitlePlacement>('bottom');

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = requestAnimationFrame(update);
      const root = rootRef.current;
      const bounds = boundsRef.current;
      const caption = captionRef.current;
      const target = tip && root ? findDemoTarget(root, tip.target) : null;
      if (!target || !bounds || !caption) {
        setPlacement('bottom');
        return;
      }
      const rect = target.getBoundingClientRect();
      const area = bounds.getBoundingClientRect();
      const tipBottom = tip?.side === 'bottom' ? rect.bottom + DEMO_MOBILE_TIP_BUBBLE_GAP_PX + DEMO_MOBILE_TIP_BUBBLE_HEIGHT_PX : rect.bottom;
      const bottomZoneTop = area.bottom - EDGE_PX - caption.offsetHeight - CLEARANCE_PX;
      setPlacement(tipBottom > bottomZoneTop ? 'top' : 'bottom');
    };
    update();
    return () => cancelAnimationFrame(frame);
  }, [tip, rootRef, boundsRef]);

  return (
    <Caption key={text} ref={captionRef} placement={placement} aria-live="polite" data-demo-subtitle>
      {text}
    </Caption>
  );
}

export default DemoMobileSubtitle;
