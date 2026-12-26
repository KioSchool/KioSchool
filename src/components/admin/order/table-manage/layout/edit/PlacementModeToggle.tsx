import styled from '@emotion/styled';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import { TABLE_PLACEMENT_MODE, TABLE_PLACEMENT_MODE_LABEL, TablePlacementMode } from '@utils/tablePlacement';

const MODES = [TABLE_PLACEMENT_MODE.TAP, TABLE_PLACEMENT_MODE.DRAG];

const Container = styled.div`
  flex-shrink: 0;
  padding: 4px;
  border-radius: 10px;
  background-color: ${Color.LIGHT_GREY};
  gap: 4px;
  ${rowFlex({ align: 'center' })};
`;

const ToggleButton = styled.button<{ active: boolean }>`
  width: 90px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: 8px;
  background-color: ${({ active }) => (active ? Color.WHITE : 'transparent')};
  box-shadow: ${({ active }) => (active ? '0 2px 8px rgba(0, 0, 0, 0.1)' : 'none')};
  color: ${({ active }) => (active ? Color.KIO_ORANGE : Color.GREY)};
  font-family: inherit;
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  ${rowFlex({ justify: 'center', align: 'center' })};
`;

interface PlacementModeToggleProps {
  mode: TablePlacementMode;
  onChange: (mode: TablePlacementMode) => void;
}

function PlacementModeToggle({ mode, onChange }: PlacementModeToggleProps) {
  return (
    <Container>
      {MODES.map((item) => (
        <ToggleButton key={item} type="button" active={item === mode} aria-pressed={item === mode} onClick={() => onChange(item)}>
          {TABLE_PLACEMENT_MODE_LABEL[item]}
        </ToggleButton>
      ))}
    </Container>
  );
}

export default PlacementModeToggle;
