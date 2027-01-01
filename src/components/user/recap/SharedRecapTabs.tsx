import styled from '@emotion/styled';
import { Color, FestivalPassColor } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

const Container = styled.div`
  flex-shrink: 0;
  height: 44px;
  box-sizing: border-box;
  padding: 4px;
  gap: 6px;
  border-radius: 99px;
  background: #2b333f;
  ${rowFlex()}
`;

const Tab = styled.button<{ isActive: boolean }>`
  flex: 1;
  padding: 0;
  border: none;
  border-radius: 99px;
  background: ${({ isActive }) => (isActive ? Color.WHITE : 'transparent')};
  color: ${({ isActive }) => (isActive ? FestivalPassColor.DARK : FestivalPassColor.DARK_TEXT)};
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
`;

export type SharedRecapTab = 'video' | 'poster' | 'nicknameCard';

interface SharedRecapTabsProps {
  tabs: { value: SharedRecapTab; label: string }[];
  value: SharedRecapTab;
  onChange: (value: SharedRecapTab) => void;
}

function SharedRecapTabs({ tabs, value, onChange }: SharedRecapTabsProps) {
  return (
    <Container role="tablist" aria-label="RECAP에서 볼 것">
      {tabs.map((tab) => (
        <Tab key={tab.value} type="button" role="tab" aria-selected={tab.value === value} isActive={tab.value === value} onClick={() => onChange(tab.value)}>
          {tab.label}
        </Tab>
      ))}
    </Container>
  );
}

export default SharedRecapTabs;
