import styled from '@emotion/styled';
import { RECAP_SCENE_MS } from '@constants/festivalPass';
import { FestivalPassColor } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import { POP_MS, pop, reveal, wobble } from './nicknameCardMotion';

const QUESTION_MARK_PATH =
  'M28.5 92.3 C32.5 92.3 35.8 93.6 38.4 96.2 C41.1 98.8 42.45 102.2 42.45 106.4 C42.45 110.6 41.1 114 38.4 116.6 C35.8 119.2 32.5 120.5 28.5 120.5 C24.5 120.5 21.15 119.15 18.45 116.45 C15.75 113.75 14.4 110.4 14.4 106.4 C14.4 102.2 15.75 98.8 18.45 96.2 C21.15 93.6 24.5 92.3 28.5 92.3 Z M60.15 33.05 C60.15 36.65 59.9 39.9 59.4 42.8 C59 45.7 58.3 48.45 57.3 51.05 C56.4 53.65 55.15 56.25 53.55 58.85 C52.05 61.35 50.25 64.05 48.15 66.95 C45.45 70.55 43.45 73.65 42.15 76.25 C40.85 78.75 40.2 81.75 40.2 85.25 L16.2 85.25 C16.2 81.85 16.4 78.85 16.8 76.25 C17.3 73.55 17.95 71.05 18.75 68.75 C19.65 66.45 20.75 64.25 22.05 62.15 C23.35 60.05 24.8 57.85 26.4 55.55 C27.9 53.45 29.15 51.55 30.15 49.85 C31.15 48.15 32 46.5 32.7 44.9 C33.4 43.2 33.9 41.45 34.2 39.65 C34.5 37.85 34.65 35.85 34.65 33.65 L34.65 33.5 C34.65 31.5 33.6 30.5 31.5 30.5 C29.5 30.5 28.5 31.5 28.5 33.5 L28.5 41.6 L4.5 43.1 L3 33.05 C3 24.65 5.5 18.15 10.5 13.55 C15.5 8.85 22.5 6.5 31.5 6.5 C40.6 6.5 47.65 8.85 52.65 13.55 C57.65 18.15 60.15 24.65 60.15 33.05 Z';

const Container = styled.div<{ popDelay: number; isPaused: boolean }>`
  z-index: 1;
  grid-area: 2 / 2;
  border-radius: 18px;
  background: ${FestivalPassColor.RECAP_CARD_YELLOW};
  animation: ${pop} ${POP_MS}ms cubic-bezier(0.34, 1.5, 0.64, 1) ${({ popDelay }) => popDelay}ms backwards, ${reveal} ${RECAP_SCENE_MS}ms ease-in-out;
  animation-play-state: running, ${({ isPaused }) => (isPaused ? 'paused' : 'running')};
  ${colFlex({ justify: 'center', align: 'center' })}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const QuestionMark = styled.svg<{ isPaused: boolean }>`
  width: 58px;
  height: 114px;
  margin-bottom: 15px;
  fill: ${FestivalPassColor.DARK};
  animation: ${wobble} ${RECAP_SCENE_MS}ms ease-in-out;
  animation-play-state: ${({ isPaused }) => (isPaused ? 'paused' : 'running')};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

interface QuestionCardProps {
  popDelay: number;
  isPaused: boolean;
}

function QuestionCard({ popDelay, isPaused }: QuestionCardProps) {
  return (
    <Container popDelay={popDelay} isPaused={isPaused}>
      <QuestionMark viewBox="3 6.5 57.15 114" isPaused={isPaused}>
        <path d={QUESTION_MARK_PATH} />
      </QuestionMark>
    </Container>
  );
}

export default QuestionCard;
