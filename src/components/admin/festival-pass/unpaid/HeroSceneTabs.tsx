import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

const fill = keyframes`
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
`;

const Container = styled.div`
  width: 100%;
  gap: 48px;
  ${rowFlex()}
`;

const Tab = styled.button<{ isActive: boolean }>`
  flex: 1;
  padding: 0;
  gap: 14px;
  border: none;
  background: none;
  color: ${({ isActive }) => (isActive ? Color.KIO_ORANGE : FestivalPassColor.DARK_TEXT)};
  font-family: inherit;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.4;
  cursor: pointer;
  ${colFlex({ align: 'start' })}

  &:focus-visible {
    outline: 2px solid ${Color.KIO_ORANGE};
    outline-offset: 6px;
  }
`;

const Track = styled.span`
  display: block;
  width: 100%;
  height: 4px;
  overflow: hidden;
  border-radius: 2px;
  background: ${FestivalPassColor.DARK_LINE};
`;

const Progress = styled.span<{ durationMs: number; isPaused: boolean; isStatic: boolean }>`
  display: block;
  height: 100%;
  background: ${Color.KIO_ORANGE};
  transform-origin: left;
  animation: ${fill} ${({ durationMs }) => durationMs}ms linear both;
  animation-name: ${({ isStatic }) => (isStatic ? 'none' : fill)};
  animation-play-state: ${({ isPaused }) => (isPaused ? 'paused' : 'running')};
`;

interface HeroSceneTabsProps {
  tabs: { label: string; durationMs: number }[];
  activeIndex: number;
  isPaused: boolean;
  isStatic: boolean;
  onSelect: (index: number) => void;
}

function HeroSceneTabs({ tabs, activeIndex, isPaused, isStatic, onSelect }: HeroSceneTabsProps) {
  return (
    <Container>
      {tabs.map(({ label, durationMs }, index) => (
        <Tab key={label} type="button" isActive={index === activeIndex} aria-pressed={index === activeIndex} onClick={() => onSelect(index)}>
          <Track>{index === activeIndex && <Progress durationMs={durationMs} isPaused={isPaused} isStatic={isStatic} />}</Track>
          {label}
        </Tab>
      ))}
    </Container>
  );
}

export default HeroSceneTabs;
