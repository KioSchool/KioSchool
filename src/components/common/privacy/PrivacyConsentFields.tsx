import styled from '@emotion/styled';
import CustomCheckbox from '@components/common/checkbox/CustomCheckbox';
import { AGE_CONFIRM_LABEL, PRIVACY_CONSENT_LABEL, PRIVACY_CONSENT_SUMMARY } from '@constants/data/privacyConsentData';
import { USER_ROUTES } from '@constants/routes';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

const Container = styled.div`
  box-sizing: border-box;
  width: 500px;
  max-width: calc(100vw - 32px);
  padding: 20px;
  border: 1px solid ${Color.BORDER_GREY};
  border-radius: 12px;
  background: ${Color.WHITE};
  word-break: keep-all;
  gap: 16px;
  ${colFlex()}
`;

const Divider = styled.div`
  width: 100%;
  height: 1px;
  background: ${Color.BORDER_GREY};
`;

const PrivacyItem = styled.div`
  gap: 10px;
  ${colFlex()}
`;

const PrivacyItemHeader = styled.div`
  gap: 8px;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const PolicyLink = styled.a`
  flex-shrink: 0;
  color: ${Color.TEXT_SUBTLE};
  font-size: 13px;
  text-decoration: underline;

  &:hover {
    color: ${Color.KIO_ORANGE};
  }
`;

const Details = styled.div`
  padding-left: 32px;
  gap: 6px;
  ${colFlex()}
`;

const DetailRow = styled.div`
  font-size: 13px;
  line-height: 1.5;
  gap: 12px;
  ${rowFlex({ align: 'start' })}
`;

const DetailLabel = styled.span`
  flex-shrink: 0;
  color: ${Color.TEXT_SUBTLE};
`;

const DetailValue = styled.span`
  color: ${Color.TEXT_DEFAULT};
`;

const NoticeArea = styled.div`
  padding-top: 4px;
  color: ${Color.TEXT_SUBTLE};
  font-size: 12px;
  line-height: 1.5;
  gap: 2px;
  ${colFlex()}
`;

const RefusalNotice = styled.p`
  margin: 0;
`;

interface PrivacyConsentFieldsProps {
  isAgeConfirmed: boolean;
  onAgeConfirmedChange: (checked: boolean) => void;
  isPrivacyConsented: boolean;
  onPrivacyConsentedChange: (checked: boolean) => void;
  refusalNotice: string;
  extraNotice?: React.ReactNode;
}

function PrivacyConsentFields({
  isAgeConfirmed,
  onAgeConfirmedChange,
  isPrivacyConsented,
  onPrivacyConsentedChange,
  refusalNotice,
  extraNotice,
}: PrivacyConsentFieldsProps) {
  return (
    <Container>
      <CustomCheckbox checked={isAgeConfirmed} onChange={onAgeConfirmedChange} label={AGE_CONFIRM_LABEL} />
      <Divider />
      <PrivacyItem>
        <PrivacyItemHeader>
          <CustomCheckbox checked={isPrivacyConsented} onChange={onPrivacyConsentedChange} label={PRIVACY_CONSENT_LABEL} />
          {/* 가입 화면에서 같은 탭으로 넘어가면 입력한 내용이 사라진다 */}
          <PolicyLink href={USER_ROUTES.PRIVACY} target="_blank" rel="noopener noreferrer" aria-label="개인정보처리방침 전체 보기">
            전체 보기
          </PolicyLink>
        </PrivacyItemHeader>
        <Details>
          {PRIVACY_CONSENT_SUMMARY.map((row) => (
            <DetailRow key={row.label}>
              <DetailLabel>{row.label}</DetailLabel>
              <DetailValue>{row.value}</DetailValue>
            </DetailRow>
          ))}
          <NoticeArea>
            <RefusalNotice>{refusalNotice}</RefusalNotice>
            {extraNotice}
          </NoticeArea>
        </Details>
      </PrivacyItem>
    </Container>
  );
}

export default PrivacyConsentFields;
