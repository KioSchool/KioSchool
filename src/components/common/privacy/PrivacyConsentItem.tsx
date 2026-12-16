import { ReactNode } from 'react';
import styled from '@emotion/styled';
import { RiCheckLine } from '@remixicon/react';
import { PrivacyConsentVariant, REQUIRED_TAG } from '@constants/data/privacyConsentData';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

const ICON_SIZE: Record<PrivacyConsentVariant, number> = {
  register: 18,
  admin: 20,
};

const Row = styled.div<{ variant: PrivacyConsentVariant }>`
  padding: ${({ variant }) => (variant === 'register' ? '2px 0' : '0')};
  gap: 8px;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const Label = styled.label<{ variant: PrivacyConsentVariant }>`
  cursor: pointer;
  user-select: none;
  gap: ${({ variant }) => (variant === 'register' ? '6px' : '8px')};
  ${rowFlex({ align: 'center' })}

  &:has(input:focus-visible) {
    outline: 2px solid ${Color.KIO_ORANGE};
    outline-offset: 2px;
    border-radius: 4px;
  }
`;

const HiddenInput = styled.input`
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
  pointer-events: none;
`;

const CheckIcon = styled(RiCheckLine)<{ checked: boolean }>`
  flex-shrink: 0;
  color: ${({ checked }) => (checked ? Color.KIO_ORANGE : Color.DISABLED_GREY)};
  transition: color 0.15s;
`;

const RequiredTag = styled.span`
  color: ${Color.KIO_ORANGE_DARK};
  font-size: 13px;
  font-weight: 500;
`;

const Text = styled.span`
  color: ${Color.TEXT_DEFAULT};
  font-size: 14px;
  line-height: 20px;
`;

interface PrivacyConsentItemProps {
  variant: PrivacyConsentVariant;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  aside?: ReactNode;
}

function PrivacyConsentItem({ variant, checked, onChange, label, aside }: PrivacyConsentItemProps) {
  return (
    <Row variant={variant}>
      <Label variant={variant}>
        <HiddenInput type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
        <CheckIcon size={ICON_SIZE[variant]} checked={checked} aria-hidden="true" />
        <RequiredTag>{REQUIRED_TAG}</RequiredTag>
        <Text>{label}</Text>
      </Label>
      {aside}
    </Row>
  );
}

export default PrivacyConsentItem;
