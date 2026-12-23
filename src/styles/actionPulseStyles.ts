import { keyframes } from '@emotion/react';

const PULSE_RING_COLOR = '255, 145, 66';
const PULSE_RING_START_ALPHA = 0.7;
const PULSE_RING_SPREAD_PX = 14;

export const ACTION_PULSE_DURATION_S = 1.6;

export const actionPulseAnimation = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(${PULSE_RING_COLOR}, ${PULSE_RING_START_ALPHA}); }
  70% { box-shadow: 0 0 0 ${PULSE_RING_SPREAD_PX}px rgba(${PULSE_RING_COLOR}, 0); }
  100% { box-shadow: 0 0 0 0 rgba(${PULSE_RING_COLOR}, 0); }
`;

export const ACTION_PULSE_STATIC_SHADOW = `0 0 0 3px rgba(${PULSE_RING_COLOR}, ${PULSE_RING_START_ALPHA})`;
