import styled from '@emotion/styled';
import { RiCheckLine } from '@remixicon/react';
import type { RecapPoster } from '@@types/festivalPass';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import { getPosterUrl } from '@utils/recap';

const Container = styled.div`
  gap: 16px;
  display: grid;
  grid-template-columns: repeat(3, max-content);
`;

const PosterButton = styled.button<{ isSelected: boolean }>`
  position: relative;
  height: clamp(180px, calc((100vh - 324px) / 2), 288px);
  aspect-ratio: 9 / 16;
  padding: 0;
  overflow: hidden;
  border: none;
  border-radius: 12px;
  background: none;
  cursor: pointer;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border: ${({ isSelected }) => (isSelected ? `4px solid ${Color.KIO_ORANGE}` : 'none')};
    border-radius: inherit;
  }

  &:focus-visible {
    outline: 2px solid ${Color.WHITE};
    outline-offset: 2px;
  }
`;

const Image = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const SelectedMark = styled.span`
  position: absolute;
  top: 8px;
  right: 8px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${Color.KIO_ORANGE};
  color: ${Color.WHITE};
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

interface PosterGridProps {
  posters: RecapPoster[];
  selectedId: number;
  onSelect: (posterId: number) => void;
}

function PosterGrid({ posters, selectedId, onSelect }: PosterGridProps) {
  return (
    <Container>
      {posters.map((poster) => {
        const isSelected = poster.id === selectedId;
        return (
          <PosterButton
            key={poster.id}
            type="button"
            aria-label={`${poster.kind} 포스터`}
            aria-pressed={isSelected}
            isSelected={isSelected}
            onClick={() => onSelect(poster.id)}
          >
            <Image src={getPosterUrl(poster)} alt="" />
            {isSelected && (
              <SelectedMark>
                <RiCheckLine size={18} />
              </SelectedMark>
            )}
          </PosterButton>
        );
      })}
    </Container>
  );
}

export default PosterGrid;
