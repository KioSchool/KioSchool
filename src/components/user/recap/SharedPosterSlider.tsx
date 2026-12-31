import { useRef } from 'react';
import styled from '@emotion/styled';
import { RiArrowLeftSLine, RiArrowRightSLine } from '@remixicon/react';
import type { SharedRecap } from '@@types/festivalPass';
import RoundIconButton from '@components/common/button/RoundIconButton';
import { FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

const MOVE_BUTTON_SIZE = 32;

const Container = styled.div`
  width: 100%;
  height: 100%;
  gap: 12px;
  ${colFlex({ align: 'center' })}
`;

const Slides = styled.div`
  flex: 1;
  width: 100%;
  min-height: 0;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  ${rowFlex()}

  &::-webkit-scrollbar {
    display: none;
  }
`;

const Slide = styled.div`
  flex: 0 0 100%;
  min-width: 0;
  scroll-snap-align: center;
  scroll-snap-stop: always;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const Image = styled.img`
  max-width: 100%;
  height: 100%;
  aspect-ratio: 9 / 16;
  border-radius: 20px;
  object-fit: cover;
`;

const Position = styled.div`
  flex-shrink: 0;
  gap: 14px;
  color: ${FestivalPassColor.DARK_CAPTION};
  font-size: 14px;
  ${rowFlex({ align: 'center' })}
`;

interface SharedPosterSliderProps {
  posters: SharedRecap['posters'];
  index: number;
  onChange: (index: number) => void;
}

function SharedPosterSlider({ posters, index, onChange }: SharedPosterSliderProps) {
  const slidesRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    const slides = slidesRef.current;
    if (slides) onChange(Math.round(slides.scrollLeft / slides.clientWidth));
  };

  const moveTo = (nextIndex: number) => {
    const slides = slidesRef.current;
    slides?.scrollTo({ left: slides.clientWidth * nextIndex, behavior: 'smooth' });
  };

  return (
    <Container>
      <Slides ref={slidesRef} onScroll={handleScroll}>
        {posters.map(({ kind, url }) => (
          <Slide key={kind}>
            <Image src={url} alt={`감사 포스터 ${kind}`} />
          </Slide>
        ))}
      </Slides>
      {posters.length > 1 && (
        <Position>
          <RoundIconButton aria-label="이전 포스터" size={MOVE_BUTTON_SIZE} disabled={index === 0} onClick={() => moveTo(index - 1)}>
            <RiArrowLeftSLine size={20} />
          </RoundIconButton>
          {index + 1} / {posters.length}
          <RoundIconButton aria-label="다음 포스터" size={MOVE_BUTTON_SIZE} disabled={index === posters.length - 1} onClick={() => moveTo(index + 1)}>
            <RiArrowRightSLine size={20} />
          </RoundIconButton>
        </Position>
      )}
    </Container>
  );
}

export default SharedPosterSlider;
