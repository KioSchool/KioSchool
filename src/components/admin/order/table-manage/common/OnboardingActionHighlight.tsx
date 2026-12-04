import { ReactNode } from 'react';
import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { ACTION_PULSE_DURATION_S, actionPulseAnimation } from '@styles/actionPulseStyles';

const DEFAULT_HIGHLIGHT_RADIUS_PX = 40;

// 링(box-shadow)이 자식 모양을 따라가려면 래퍼가 자식과 같은 radius 여야 하고, inline 자식의 descender 여백이 없어야 한다
const Container = styled('div', { shouldForwardProp: (prop) => prop !== 'active' && prop !== 'borderRadius' })<{ active: boolean; borderRadius: number }>`
  display: flex;
  border-radius: ${({ borderRadius }) => borderRadius}px;
  ${({ active }) =>
    active &&
    css`
      animation: ${actionPulseAnimation} ${ACTION_PULSE_DURATION_S}s ease-out infinite;
    `}
`;

interface OnboardingActionHighlightProps {
  active: boolean;
  borderRadius?: number;
  className?: string;
  children: ReactNode;
}

function OnboardingActionHighlight({ active, borderRadius = DEFAULT_HIGHLIGHT_RADIUS_PX, className, children }: OnboardingActionHighlightProps) {
  return (
    <Container active={active} borderRadius={borderRadius} className={className}>
      {children}
    </Container>
  );
}

export default OnboardingActionHighlight;
