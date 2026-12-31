import styled from '@emotion/styled';
import { Link } from 'react-router-dom';
import AppContainer from '@components/common/container/AppContainer';
import PageSeo from '@components/common/page/PageSeo';
import { MARKETING_SEO } from '@constants/marketingSeo';
import SiteFooter from '@components/common/footer/SiteFooter';
import PrivacyPolicyTable from '@components/user/privacy/PrivacyPolicyTable';
import { REFUND_CASES, REFUND_POLICY_EFFECTIVE_DATE, REFUND_REQUEST_DEADLINE } from '@constants/data/refundPolicy';
import { USER_ROUTES } from '@constants/routes';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import { mobileMediaQuery } from '@styles/globalStyles';

const Page = styled.div``;

const PageContent = styled.main`
  max-width: 760px;
  width: 100%;
  min-height: 720px;
  padding: 130px 20px 96px;
  box-sizing: border-box;
  word-break: keep-all;
  gap: 40px;
  ${colFlex()};

  ${mobileMediaQuery} {
    padding: 110px 16px 64px;
    gap: 32px;
  }
`;

const Header = styled.header`
  gap: 12px;
  ${colFlex()};
`;

const Eyebrow = styled.span`
  color: ${Color.KIO_ORANGE};
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.08em;
`;

const Title = styled.h1`
  margin: 0;
  color: #191f28;
  font-size: 38px;
  line-height: 1.3;

  ${mobileMediaQuery} {
    font-size: 30px;
  }
`;

const EffectiveDate = styled.span`
  color: #8b95a1;
  font-size: 14px;
`;

const Section = styled.section`
  gap: 14px;
  ${colFlex()};
`;

const SectionTitle = styled.h2`
  margin: 0;
  color: #191f28;
  font-size: 20px;
  line-height: 1.4;
`;

const Paragraph = styled.p`
  margin: 0;
  color: #4e5968;
  font-size: 15px;
  line-height: 1.75;
`;

const ContactLink = styled(Link)`
  color: ${FestivalPassColor.ACCENT_TEXT};
  font-weight: 700;
`;

function RefundPolicy() {
  return (
    <Page>
      <PageSeo {...MARKETING_SEO.refundPolicy} />
      <AppContainer useFlex={colFlex({ align: 'center' })} customWidth="100%" useTitle={false} useFullHeight={true}>
        <PageContent>
          <Header>
            <Eyebrow>REFUND</Eyebrow>
            <Title>축제 패스 환불 규정</Title>
            <EffectiveDate>시행일 {REFUND_POLICY_EFFECTIVE_DATE}</EffectiveDate>
          </Header>
          <Section>
            <SectionTitle>1. 환불받을 수 있는 때</SectionTitle>
            <PrivacyPolicyTable headers={['언제', '환불']} rows={REFUND_CASES} />
          </Section>
          <Section>
            <SectionTitle>2. 환불받는 방법</SectionTitle>
            <Paragraph>
              <ContactLink to={USER_ROUTES.CONTACT}>문의하기</ContactLink>로 보낸 사람 이름과 환불받을 계좌를 알려 주시기 바랍니다.
              <br />
              요청한 날부터 3영업일 안에 돌려 드립니다.
              <br />
              축제가 취소된 경우에는 {REFUND_REQUEST_DEADLINE}까지 요청해 주시기 바랍니다.
            </Paragraph>
          </Section>
        </PageContent>
      </AppContainer>
      <SiteFooter />
    </Page>
  );
}

export default RefundPolicy;
