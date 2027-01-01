import styled from '@emotion/styled';
import { Color, FestivalPassColor } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

const Container = styled.div`
  flex-shrink: 0;
  padding: 4px;
  gap: 2px;
  border-radius: 100px;
  background: ${FestivalPassColor.SURFACE};
  ${rowFlex({ align: 'center' })}
`;

const Tab = styled.button<{ isActive: boolean }>`
  padding: 8px 18px;
  border: none;
  border-radius: 100px;
  background: ${({ isActive }) => (isActive ? FestivalPassColor.DARK : 'transparent')};
  color: ${({ isActive }) => (isActive ? Color.WHITE : FestivalPassColor.TEXT)};
  font-family: inherit;
  font-size: 14px;
  font-weight: ${({ isActive }) => (isActive ? 700 : 400)};
  line-height: 1.4;
  white-space: nowrap;
  cursor: pointer;

  &:disabled {
    color: ${Color.TEXT_HINT};
    cursor: default;
  }

  &:focus-visible {
    outline: 2px solid ${Color.KIO_ORANGE};
  }
`;

export interface SegmentTab<T extends string> {
  value: T;
  label: string;
  disabled?: boolean;
}

interface SegmentTabsProps<T extends string> {
  tabs: SegmentTab<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
}

function SegmentTabs<T extends string>({ tabs, value, onChange, ariaLabel }: SegmentTabsProps<T>) {
  return (
    <Container role="tablist" aria-label={ariaLabel}>
      {tabs.map((tab) => (
        <Tab
          key={tab.value}
          type="button"
          role="tab"
          aria-selected={tab.value === value}
          isActive={tab.value === value}
          disabled={tab.disabled}
          onClick={() => onChange(tab.value)}
        >
          {tab.label}
        </Tab>
      ))}
    </Container>
  );
}

export default SegmentTabs;
