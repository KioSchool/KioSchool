import { ChangeEvent } from 'react';
import { NON_DIGIT_REGEX, formatNumber } from '@utils/formatNumber';
import SettlementInput from './SettlementInput';

interface NumericInputProps {
  ariaLabel: string;
  value: number;
  max: number;
  disabled: boolean;
  onChange: (value: number) => void;
}

function NumericInput({ ariaLabel, value, max, disabled, onChange }: NumericInputProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => onChange(Math.min(max, Number(event.target.value.replace(NON_DIGIT_REGEX, ''))));

  return (
    <SettlementInput
      aria-label={ariaLabel}
      inputMode="numeric"
      placeholder="0"
      value={value === 0 ? '' : formatNumber(value)}
      disabled={disabled}
      onChange={handleChange}
    />
  );
}

export default NumericInput;
