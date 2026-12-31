import styled from '@emotion/styled';
import type { Keyframes } from '@emotion/react';
import { RECAP_SCENE_MS } from '@constants/festivalPass';
import QuestionCard from './QuestionCard';
import { POP_MS, getPopDelay, pop } from './nicknameCardMotion';
import { NICKNAME_CARDS } from './nicknameCardList';
import type { NicknameCardsLayout } from './nicknameCardList';

const STAGE_WIDTH = 1112;

const Stage = styled.div<{ textEdge: NicknameCardsLayout['textEdge'] }>`
  position: absolute;
  top: 0;
  left: 50%;
  z-index: -1;
  width: ${STAGE_WIDTH}px;
  height: 100%;
  margin-left: -${STAGE_WIDTH / 2}px;
  clip-path: polygon(${({ textEdge }) => `${textEdge.top}px 0, 100% 0, 100% 100%, ${textEdge.bottom}px 100%`});
`;

const Grid = styled.div<{ layout: NicknameCardsLayout }>`
  position: absolute;
  top: ${({ layout }) => layout.top}px;
  left: ${({ layout }) => layout.left}px;
  display: grid;
  grid-template: repeat(3, 190px) / repeat(3, 232px);
  gap: 14px;
  transform: rotate(-9deg) scale(${({ layout }) => layout.scale});
  transform-origin: 0 0;
`;

const Card = styled.div<{ image: string; color: string; row: number; column: number; light: Keyframes; popDelay: number; isPaused: boolean }>`
  grid-area: ${({ row, column }) => `${row} / ${column}`};
  border-radius: 18px;
  background: ${({ image, color }) => `${color} url(${image})`} center / cover no-repeat;
  animation: ${pop} ${POP_MS}ms ease-out ${({ popDelay }) => popDelay}ms backwards, ${({ light }) => light} ${RECAP_SCENE_MS}ms linear;
  /* 마우스를 올린 채 점을 눌러도 카드가 보이도록 등장 동작은 멈추지 않는다 */
  animation-play-state: running, ${({ isPaused }) => (isPaused ? 'paused' : 'running')};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

interface NicknameCardsProps {
  layout: NicknameCardsLayout;
  isPaused: boolean;
}

function NicknameCards({ layout, isPaused }: NicknameCardsProps) {
  return (
    <Stage textEdge={layout.textEdge} aria-hidden>
      <Grid layout={layout}>
        {NICKNAME_CARDS.map((card, order) => (
          <Card key={card.image} {...card} popDelay={getPopDelay(order)} isPaused={isPaused} />
        ))}
        <QuestionCard popDelay={getPopDelay(NICKNAME_CARDS.length)} isPaused={isPaused} />
      </Grid>
    </Stage>
  );
}

export default NicknameCards;
