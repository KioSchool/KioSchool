import styled from '@emotion/styled';
import { RiCheckLine } from '@remixicon/react';
import { ALL_AGREE_LABEL, PrivacyConsentVariant } from '@constants/data/privacyConsentData';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

const Label = styled.label<{ variant: PrivacyConsentVariant; checked: boolean }>`
  box-sizing: border-box;
  padding: ${({ variant }) => (variant === 'admin' ? '16px 18px' : '4px 0 0')};
  border: ${({ variant }) => (variant === 'admin' ? '1px solid' : 'none')};
  border-color: ${({ checked }) => (checked ? Color.KIO_ORANGE : Color.BORDER_GREY)};
  border-radius: 12px;
  background: ${Color.WHITE};
  cursor: pointer;
  user-select: none;
  transition: border-color 0.15s;
  gap: 10px;
  ${rowFlex({ align: 'center' })}

  &:has(input:focus-visible) {
    outline: 2px solid ${Color.KIO_ORANGE};
    outline-offset: 2px;
  }
`;

const HiddenInput = styled.input`
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
  pointer-events: none;
`;

const Box = styled.span<{ checked: boolean }>`
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  box-sizing: border-box;
  border: 1px solid ${({ checked }) => (checked ? Color.KIO_ORANGE : Color.GREY_ICON_BG)};
  border-radius: 4px;
  background: ${({ checked }) => (checked ? Color.KIO_ORANGE : Color.WHITE)};
  transition: all 0.15s;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const Text = styled.span<{ variant: PrivacyConsentVariant }>`
  color: ${Color.TEXT_STRONG};
  font-size: ${({ variant }) => (variant === 'admin' ? '16px' : '15px')};
  font-weight: 700;
  line-height: 1.5;
`;

interface PrivacyConsentAllAgreeProps {
  variant: PrivacyConsentVariant;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

function PrivacyConsentAllAgree({ variant, checked, onChange }: PrivacyConsentAllAgreeProps) {
  return (
    <Label variant={variant} checked={checked}>
      <HiddenInput type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
      <Box checked={checked} aria-hidden="true">
        {checked && <RiCheckLine size={16} color={Color.WHITE} />}
      </Box>
      <Text variant={variant}>{ALL_AGREE_LABEL}</Text>
    </Label>
  );
}

export default PrivacyConsentAllAgree;
