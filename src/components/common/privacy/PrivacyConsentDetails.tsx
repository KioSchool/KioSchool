import styled from '@emotion/styled';
import { PRIVACY_CONSENT_SUMMARY, PrivacyConsentVariant } from '@constants/data/privacyConsentData';
import { USER_ROUTES } from '@constants/routes';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

const INDENT: Record<PrivacyConsentVariant, string> = {
  register: '27px',
  admin: '28px',
};

const Container = styled.div<{ variant: PrivacyConsentVariant }>`
  padding: 2px 0 0 ${({ variant }) => INDENT[variant]};
  word-break: keep-all;
  gap: 4px;
  ${colFlex()}
`;

const Row = styled.div`
  font-size: 13px;
  line-height: 20px;
  gap: 12px;
  ${rowFlex({ align: 'start' })}
`;

const RowLabel = styled.span`
  flex-shrink: 0;
  color: ${Color.TEXT_SUBTLE};
`;

const RowValue = styled.span`
  color: ${Color.TEXT_DEFAULT};
`;

const Footer = styled.div`
  padding-top: 2px;
  color: ${Color.TEXT_SUBTLE};
  font-size: 12px;
  line-height: 18px;
  gap: 8px;
  ${rowFlex({ justify: 'space-between', align: 'start' })}
`;

const RefusalNotice = styled.p`
  margin: 0;
`;

const PolicyLink = styled.a`
  flex-shrink: 0;
  color: ${Color.TEXT_SUBTLE};
  text-decoration: underline;

  &:hover {
    color: ${Color.KIO_ORANGE};
  }
`;

interface PrivacyConsentDetailsProps {
  id: string;
  variant: PrivacyConsentVariant;
  refusalNotice: string;
}

function PrivacyConsentDetails({ id, variant, refusalNotice }: PrivacyConsentDetailsProps) {
  return (
    <Container id={id} variant={variant}>
      {PRIVACY_CONSENT_SUMMARY.map((row) => (
        <Row key={row.label}>
          <RowLabel>{row.label}</RowLabel>
          <RowValue>{row.value}</RowValue>
        </Row>
      ))}
      <Footer>
        <RefusalNotice>{refusalNotice}</RefusalNotice>
        {/* 가입 화면에서 같은 탭으로 넘어가면 입력한 내용이 사라진다 */}
        <PolicyLink href={USER_ROUTES.PRIVACY} target="_blank" rel="noopener noreferrer">
          처리방침 전체 보기
        </PolicyLink>
      </Footer>
    </Container>
  );
}

export default PrivacyConsentDetails;
