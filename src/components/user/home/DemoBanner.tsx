import styled from '@emotion/styled';
import RevealOnScroll from '@components/user/landing/RevealOnScroll';
import { LandingColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { mobileMediaQuery } from '@styles/globalStyles';
import { LandingInner, landingEyebrowTypography } from '@styles/landingStyles';
import { DEMO_ENTRY } from '@constants/analytics';
import { DEMO_MOBILE_INTRO } from '@constants/data/demo/demoMobileScenes';
import LandingDemoButton from '@components/user/landing/LandingDemoButton';

const Section = styled.section`
  width: 100%;
  padding-bottom: 160px;
  background: #ffffff;
  color: ${LandingColor.TEXT};

  ${mobileMediaQuery} {
    padding-bottom: 120px;
  }
`;

const Banner = styled.div`
  padding: 48px 56px;
  gap: 48px;
  border-radius: 16px;
  background: ${LandingColor.TINT};
  ${rowFlex({ justify: 'space-between', align: 'center' })}

  ${mobileMediaQuery} {
    padding: 32px 24px;
    gap: 24px;
    ${colFlex({ align: 'stretch' })}
  }
`;

const Text = styled.div`
  max-width: 600px;
`;

const Eyebrow = styled.div`
  ${landingEyebrowTypography}
  margin-bottom: 8px;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 32px;
  font-weight: 700;
  line-height: 1.35;
  letter-spacing: -0.02em;

  ${mobileMediaQuery} {
    font-size: 26px;
  }
`;

const Description = styled.p`
  margin: 10px 0 0;
  font-size: 17px;
  line-height: 1.55;
  color: ${LandingColor.SUB_TEXT};

  ${mobileMediaQuery} {
    font-size: 16px;
  }
`;

const PcDescription = styled.span`
  ${mobileMediaQuery} {
    display: none;
  }
`;

// 폰 체험은 손님 주문만 직접 하고 운영진 화면은 저절로 넘어가서, 폰에서는 그 방식대로 설명한다
const MobileDescription = styled.span`
  display: none;

  ${mobileMediaQuery} {
    display: inline;
  }
`;

const Action = styled.div`
  flex: none;
  gap: 12px;
  ${colFlex({ align: 'center' })}

  ${mobileMediaQuery} {
    ${colFlex({ align: 'stretch' })}
  }
`;

const Caption = styled.small`
  font-size: 14px;
  color: ${LandingColor.SUB_TEXT};
  text-align: center;
`;

function DemoBanner() {
  return (
    <Section>
      <LandingInner>
        <RevealOnScroll>
          <Banner>
            <Text>
              <Eyebrow>1분 체험</Eyebrow>
              <Title>체험해 보세요</Title>
              <Description>
                <PcDescription>
                  7번 테이블 손님의 주문을 직접 처리해 보는 1분 체험입니다. 손님 화면과 운영진 화면을 번갈아 눌러 보세요. 실제 주문이나 송금은 발생하지
                  않습니다.
                </PcDescription>
                <MobileDescription>{DEMO_MOBILE_INTRO.description}</MobileDescription>
              </Description>
            </Text>
            <Action>
              <LandingDemoButton entry={DEMO_ENTRY.BANNER} size="large" />
              <Caption>회원가입 없이 바로 시작돼요</Caption>
            </Action>
          </Banner>
        </RevealOnScroll>
      </LandingInner>
    </Section>
  );
}

export default DemoBanner;
