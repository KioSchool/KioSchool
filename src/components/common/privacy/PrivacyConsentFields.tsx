import { useId, useState } from 'react';
import styled from '@emotion/styled';
import { RiArrowDownSLine, RiArrowUpSLine } from '@remixicon/react';
import { AGE_CONFIRM_LABEL, PRIVACY_CONSENT_LABEL, PrivacyConsentValue, PrivacyConsentVariant } from '@constants/data/privacyConsentData';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { isPrivacyConsentComplete } from '@utils/privacyConsent';
import PrivacyConsentAllAgree from './PrivacyConsentAllAgree';
import PrivacyConsentDetails from './PrivacyConsentDetails';
import PrivacyConsentItem from './PrivacyConsentItem';

const Container = styled.div<{ variant: PrivacyConsentVariant }>`
  width: 100%;
  gap: ${({ variant }) => (variant === 'register' ? '8px' : '0')};
  ${colFlex()}
`;

const Divider = styled.div`
  height: 1px;
  margin: 4px 0;
  background: ${Color.BORDER_GREY};
`;

const Items = styled.div<{ variant: PrivacyConsentVariant }>`
  padding: ${({ variant }) => (variant === 'register' ? '0 0 0 3px' : '14px 18px 0 20px')};
  gap: ${({ variant }) => (variant === 'register' ? '8px' : '12px')};
  ${colFlex()}
`;

const DetailToggle = styled.button`
  flex-shrink: 0;
  padding: 0;
  border: none;
  background: none;
  color: ${Color.TEXT_SUBTLE};
  font-family: inherit;
  font-size: 13px;
  cursor: pointer;
  gap: 2px;
  ${rowFlex({ align: 'center' })}

  &:hover {
    color: ${Color.TEXT_DEFAULT};
  }
`;

interface PrivacyConsentFieldsProps {
  variant: PrivacyConsentVariant;
  value: PrivacyConsentValue;
  onChange: (value: PrivacyConsentValue) => void;
  refusalNotice: string;
}

function PrivacyConsentFields({ variant, value, onChange, refusalNotice }: PrivacyConsentFieldsProps) {
  const detailsId = useId();
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const handleAllAgreeChange = (checked: boolean) => {
    onChange({ ageOver14: checked, privacyConsent: checked });
  };

  const handleAgeOver14Change = (checked: boolean) => {
    onChange({ ...value, ageOver14: checked });
  };

  const handlePrivacyConsentChange = (checked: boolean) => {
    onChange({ ...value, privacyConsent: checked });
  };

  const handleDetailToggle = () => {
    setIsDetailOpen((prev) => !prev);
  };

  const detailToggle = (
    <DetailToggle type="button" onClick={handleDetailToggle} aria-expanded={isDetailOpen} aria-controls={detailsId}>
      {isDetailOpen ? '접기' : '보기'}
      {isDetailOpen && <RiArrowUpSLine size={16} aria-hidden="true" />}
      {!isDetailOpen && <RiArrowDownSLine size={16} aria-hidden="true" />}
    </DetailToggle>
  );

  return (
    <Container variant={variant}>
      <PrivacyConsentAllAgree variant={variant} checked={isPrivacyConsentComplete(value)} onChange={handleAllAgreeChange} />
      {variant === 'register' && <Divider />}
      <Items variant={variant}>
        <PrivacyConsentItem variant={variant} checked={value.ageOver14} onChange={handleAgeOver14Change} label={AGE_CONFIRM_LABEL} />
        <PrivacyConsentItem
          variant={variant}
          checked={value.privacyConsent}
          onChange={handlePrivacyConsentChange}
          label={PRIVACY_CONSENT_LABEL}
          aside={detailToggle}
        />
        {isDetailOpen && <PrivacyConsentDetails id={detailsId} variant={variant} refusalNotice={refusalNotice} />}
      </Items>
    </Container>
  );
}

export default PrivacyConsentFields;
