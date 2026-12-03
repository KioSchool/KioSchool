import styled from '@emotion/styled';
import CustomCheckbox from '@components/common/checkbox/CustomCheckbox';
import { PRIVACY_CONSENT_SUMMARY } from '@constants/data/privacyConsentData';
import { USER_ROUTES } from '@constants/routes';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

const Container = styled.div`
  width: 500px;
  max-width: calc(100vw - 32px);
  gap: 12px;
  ${colFlex()}
`;

const SummaryBox = styled.div`
  padding: 16px;
  border: 1px solid ${Color.BORDER_GREY};
  border-radius: 12px;
  background: ${Color.LIGHT_GREY};
  word-break: keep-all;
  gap: 8px;
  ${colFlex()}
`;

const SummaryTitle = styled.div`
  color: ${Color.TEXT_STRONG};
  font-size: 14px;
  font-weight: 700;
`;

const SummaryRow = styled.div`
  font-size: 13px;
  line-height: 1.5;
  gap: 12px;
  ${rowFlex({ align: 'start' })}
`;

const SummaryLabel = styled.span`
  width: 56px;
  flex-shrink: 0;
  color: ${Color.TEXT_SUBTLE};
`;

const SummaryValue = styled.span`
  color: ${Color.TEXT_DEFAULT};
`;

const SummaryFooter = styled.div`
  font-size: 13px;
  line-height: 1.5;
  gap: 12px;
  ${rowFlex({ justify: 'space-between', align: 'end' })}
`;

const RefusalNotice = styled.span`
  color: ${Color.TEXT_SUBTLE};
`;

const PolicyLink = styled.a`
  flex-shrink: 0;
  color: ${Color.TEXT_DEFAULT};
  text-decoration: underline;

  &:hover {
    color: ${Color.KIO_ORANGE};
  }
`;

const CheckboxList = styled.div`
  gap: 10px;
  ${colFlex()}
`;

interface PrivacyConsentFieldsProps {
  isAgeConfirmed: boolean;
  onAgeConfirmedChange: (checked: boolean) => void;
  isPrivacyConsented: boolean;
  onPrivacyConsentedChange: (checked: boolean) => void;
  refusalNotice: string;
}

function PrivacyConsentFields({
  isAgeConfirmed,
  onAgeConfirmedChange,
  isPrivacyConsented,
  onPrivacyConsentedChange,
  refusalNotice,
}: PrivacyConsentFieldsProps) {
  return (
    <Container>
      <SummaryBox>
        <SummaryTitle>개인정보 수집·이용 동의 (필수)</SummaryTitle>
        {PRIVACY_CONSENT_SUMMARY.map((row) => (
          <SummaryRow key={row.label}>
            <SummaryLabel>{row.label}</SummaryLabel>
            <SummaryValue>{row.value}</SummaryValue>
          </SummaryRow>
        ))}
        <SummaryFooter>
          <RefusalNotice>{refusalNotice}</RefusalNotice>
          {/* 가입 화면에서 같은 탭으로 넘어가면 입력한 내용이 사라진다 */}
          <PolicyLink href={USER_ROUTES.PRIVACY} target="_blank" rel="noopener noreferrer">
            개인정보처리방침 전체 보기
          </PolicyLink>
        </SummaryFooter>
      </SummaryBox>
      <CheckboxList>
        <CustomCheckbox checked={isAgeConfirmed} onChange={onAgeConfirmedChange} label="만 14세 이상이에요" />
        <CustomCheckbox checked={isPrivacyConsented} onChange={onPrivacyConsentedChange} label="개인정보 수집·이용에 동의해요" />
      </CheckboxList>
    </Container>
  );
}

export default PrivacyConsentFields;
