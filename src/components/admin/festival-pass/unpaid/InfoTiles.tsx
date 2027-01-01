import styled from '@emotion/styled';
import { useEffect, useState } from 'react';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { HERO_INFO_STEP_MS } from '@constants/festivalPass';
import type { InfoTileStep } from './infoTileData';

const Grid = styled.ul`
  width: 548px;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, 268px);
  gap: 12px;
  list-style: none;
`;

const Tile = styled.li<{ isLit: boolean }>`
  height: 108px;
  box-sizing: border-box;
  padding: 12px;
  gap: 16px;
  border-radius: 16px;
  background: ${({ isLit }) => (isLit ? Color.WHITE : '#2b333f')};
  transition: background 0.3s ease;
  ${rowFlex({ align: 'center' })}
`;

const Picture = styled.span<{ isLit: boolean; isFull: boolean }>`
  flex-shrink: 0;
  width: 96px;
  height: 84px;
  overflow: hidden;
  border-radius: 12px;
  background: ${({ isLit }) => (isLit ? FestivalPassColor.TINT : Color.WHITE)};
  transition: background 0.3s ease;

  img {
    display: block;
    width: 100%;
    height: 100%;
    mix-blend-mode: ${({ isFull }) => (isFull ? 'normal' : 'multiply')};
  }
`;

const TextGroup = styled.span`
  gap: 4px;
  ${colFlex()}
`;

const When = styled.span<{ isLit: boolean }>`
  color: ${({ isLit }) => (isLit ? FestivalPassColor.ACCENT_TEXT : FestivalPassColor.DARK_TEXT)};
  font-size: 14px;
  transition: color 0.3s ease;
`;

const Title = styled.strong<{ isLit: boolean }>`
  color: ${({ isLit }) => (isLit ? FestivalPassColor.TEXT : Color.WHITE)};
  font-size: 18px;
  line-height: 1.35;
  transition: color 0.3s ease;
`;

interface InfoTilesProps {
  steps: InfoTileStep[];
  isPaused: boolean;
}

function InfoTiles({ steps, isPaused }: InfoTilesProps) {
  const [litStep, setLitStep] = useState(0);

  useEffect(() => {
    if (isPaused || litStep >= steps.length - 1) return undefined;

    const timer = setTimeout(() => setLitStep((prev) => prev + 1), HERO_INFO_STEP_MS);
    return () => clearTimeout(timer);
  }, [isPaused, litStep, steps.length]);

  return (
    <Grid>
      {steps.flatMap(({ when, tiles }, stepIndex) =>
        tiles.map(({ title, image, isFullImage }) => (
          <Tile key={title} isLit={stepIndex === litStep}>
            <Picture isLit={stepIndex === litStep} isFull={isFullImage === true}>
              <img src={image} alt="" />
            </Picture>
            <TextGroup>
              <When isLit={stepIndex === litStep}>{when}</When>
              <Title isLit={stepIndex === litStep}>{title}</Title>
            </TextGroup>
          </Tile>
        )),
      )}
    </Grid>
  );
}

export default InfoTiles;
