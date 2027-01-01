import styled from '@emotion/styled';
import { RiArrowDownSLine } from '@remixicon/react';
import { Color, FestivalPassColor } from '@resources/colors';

const Container = styled.span<{ width: number }>`
  position: relative;
  flex-shrink: 0;
  width: ${({ width }) => width}px;
  color: ${FestivalPassColor.CAPTION};
`;

const Select = styled.select<{ isHighlighted: boolean }>`
  width: 100%;
  height: 47px;
  padding: 0 36px 0 14px;
  border: 1.5px solid ${({ isHighlighted }) => (isHighlighted ? Color.KIO_ORANGE : '#b0b8c1')};
  border-radius: 10px;
  outline-color: ${Color.KIO_ORANGE};
  background: ${Color.WHITE};
  color: ${FestivalPassColor.TEXT};
  font-family: inherit;
  font-size: 15px;
  appearance: none;
  cursor: pointer;

  &:disabled {
    opacity: 1;
    cursor: default;
  }
`;

const Arrow = styled(RiArrowDownSLine)`
  position: absolute;
  top: 13px;
  right: 12px;
  pointer-events: none;
`;

interface PassSelectProps {
  ariaLabel: string;
  width: number;
  value: string;
  options: { value: string; label: string }[];
  isHighlighted?: boolean;
  onChange?: (value: string) => void;
}

function PassSelect({ ariaLabel, width, value, options, isHighlighted = false, onChange }: PassSelectProps) {
  return (
    <Container width={width}>
      <Select aria-label={ariaLabel} value={value} isHighlighted={isHighlighted} disabled={!onChange} onChange={(event) => onChange?.(event.target.value)}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>
      <Arrow size={20} aria-hidden="true" />
    </Container>
  );
}

export default PassSelect;
