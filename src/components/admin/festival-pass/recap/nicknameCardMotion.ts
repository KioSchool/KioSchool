import { keyframes } from '@emotion/react';
import { RECAP_SCENE_MS } from '@constants/festivalPass';

const POP_START_MS = 100;
const POP_STEP_MS = 70;
export const POP_MS = 300;

const DIM_START_MS = 1000;
const DIM_END_MS = 1080;
const FIRST_LAP = { startMs: 1100, stepMs: 100 };
const SECOND_LAP = { startMs: 1850, stepMs: 150 };
const LIGHT_IN_MS = 50;
const LIGHT_HOLD_MS = 120;
const LIGHT_OUT_MS = 400;
const REVEAL_START_MS = 3150;
const REVEAL_PEAK_MS = 3280;
const REVEAL_END_MS = 3450;
const WOBBLE_STEP_MS = 150;

const DIMMED = 'filter: brightness(0.5); transform: scale(1);';
const LIT = 'filter: brightness(1); transform: scale(1.05);';
const NORMAL = 'filter: brightness(1); transform: scale(1);';

const at = (ms: number) => `${(ms / RECAP_SCENE_MS) * 100}%`;

const getLapFrames = (litAt: number) => `
  ${at(litAt)} { ${DIMMED} }
  ${at(litAt + LIGHT_IN_MS)}, ${at(litAt + LIGHT_HOLD_MS)} { ${LIT} }
`;

export const getPopDelay = (order: number) => POP_START_MS + order * POP_STEP_MS;

export const pop = keyframes`
  from { scale: 0; }
  to { scale: 1; }
`;

export const getLightKeyframes = (order: number, isLast: boolean) => {
  const firstLitAt = FIRST_LAP.startMs + order * FIRST_LAP.stepMs;
  const secondLitAt = SECOND_LAP.startMs + order * SECOND_LAP.stepMs;
  const secondLapEnd = isLast ? '' : `${at(secondLitAt + LIGHT_OUT_MS)}, ${at(REVEAL_START_MS)} { ${DIMMED} }`;

  return keyframes`
    0%, ${at(DIM_START_MS)} { ${NORMAL} }
    ${at(DIM_END_MS)} { ${DIMMED} }
    ${getLapFrames(firstLitAt)}
    ${at(firstLitAt + LIGHT_OUT_MS)} { ${DIMMED} }
    ${getLapFrames(secondLitAt)}
    ${secondLapEnd}
    ${at(REVEAL_PEAK_MS)}, 100% { ${NORMAL} }
  `;
};

export const reveal = keyframes`
  0%, ${at(REVEAL_START_MS)} { transform: scale(1); }
  ${at(REVEAL_PEAK_MS)} { transform: scale(1.17); }
  ${at(REVEAL_END_MS)}, 100% { transform: scale(1); }
`;

export const wobble = keyframes`
  0%, ${at(REVEAL_START_MS)} { transform: rotate(0deg); }
  ${at(REVEAL_START_MS + WOBBLE_STEP_MS)} { transform: rotate(-6deg); }
  ${at(REVEAL_START_MS + 2 * WOBBLE_STEP_MS)} { transform: rotate(6deg); }
  ${at(REVEAL_START_MS + 3 * WOBBLE_STEP_MS)} { transform: rotate(-3deg); }
  ${at(REVEAL_START_MS + 4 * WOBBLE_STEP_MS)}, 100% { transform: rotate(0deg); }
`;
