import styled from '@emotion/styled';
import { RiCloseLine } from '@remixicon/react';
import { Link } from 'react-router-dom';
import { DEMO_ACTION } from '@constants/analytics';
import { DEMO_MOBILE_INTRO } from '@constants/data/demo/demoMobileScenes';
import { DEMO_STEP } from '@constants/data/demo/demoSteps';
import { CUSTOMER_SCREEN_WIDTH_PX } from '@constants/layout';
import { USER_ROUTES } from '@constants/routes';
import DemoGuestScreen from '@components/user/demo/guest/DemoGuestScreen';
import { LandingColor } from '@resources/colors';
import kioLogo from '@resources/image/kioLogo.png';
import { demoMobilePrimaryButtonStyle } from '@styles/demoMobileStyles';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { trackDemoAction } from '@utils/demo/demoAnalytics';
import DemoMobileHeadline from './DemoMobileHeadline';

const PREVIEW_SCALE = 0.5;
const GUEST_SCREEN_HEIGHT_PX = 844;
const PHONE_BORDER_PX = 6;

const Container = styled.div`
  flex: 1;
  min-height: 0;
  background: #ffffff;
  ${colFlex()}
`;

const Top = styled.div`
  flex: none;
  height: 56px;
  padding: 0 6px 0 20px;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const Logo = styled.img`
  height: 20px;
`;

const CloseLink = styled(Link)`
  width: 44px;
  height: 44px;
  color: ${LandingColor.CAPTION};
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const Body = styled.div`
  flex: 1;
  min-height: 0;
  padding: 8px 20px 20px;
  gap: 16px;
  ${colFlex()}
`;

const Chips = styled.ul`
  flex: none;
  margin: 0;
  padding: 0;
  gap: 6px;
  list-style: none;
  flex-wrap: wrap;
  ${rowFlex()}
`;

const Chip = styled.li`
  height: 26px;
  padding: 0 10px;
  border-radius: 13px;
  background: ${LandingColor.TINT};
  font-size: 13px;
  font-weight: 700;
  color: ${LandingColor.ACCENT_TEXT};
  ${rowFlex({ align: 'center' })}
`;

const Preview = styled.div`
  flex: 1;
  min-height: 0;
  padding-top: 24px;
  overflow: hidden;
  border-radius: 20px;
  background: ${LandingColor.SURFACE};
  pointer-events: none;
  ${colFlex({ align: 'center' })}
`;

const Phone = styled.div`
  position: relative;
  flex: none;
  width: ${CUSTOMER_SCREEN_WIDTH_PX * PREVIEW_SCALE}px;
  height: ${GUEST_SCREEN_HEIGHT_PX * PREVIEW_SCALE}px;
  overflow: hidden;
  border: ${PHONE_BORDER_PX}px solid ${LandingColor.DARK};
  border-radius: 26px;
  background: #ffffff;
  transform: translateZ(0);
`;

const PhoneScreen = styled.div`
  width: ${CUSTOMER_SCREEN_WIDTH_PX}px;
  height: ${GUEST_SCREEN_HEIGHT_PX}px;
  transform: scale(${PREVIEW_SCALE});
  transform-origin: 0 0;
`;

const StartButton = styled.button`
  ${demoMobilePrimaryButtonStyle}
  width: 100%;
`;

interface DemoMobileIntroProps {
  onStart: () => void;
}

function DemoMobileIntro({ onStart }: DemoMobileIntroProps) {
  return (
    <Container>
      <Top>
        <Logo src={kioLogo} alt="키오스쿨" />
        <CloseLink to={USER_ROUTES.HOME} aria-label="체험 닫기" onClick={() => trackDemoAction(DEMO_ACTION.CLOSE, DEMO_STEP.START)}>
          <RiCloseLine size={22} />
        </CloseLink>
      </Top>
      <Body>
        <DemoMobileHeadline eyebrow={DEMO_MOBILE_INTRO.eyebrow} titleLines={DEMO_MOBILE_INTRO.titleLines} description={DEMO_MOBILE_INTRO.description} />
        <Chips>
          {DEMO_MOBILE_INTRO.chips.map((chip) => (
            <Chip key={chip}>{chip}</Chip>
          ))}
        </Chips>
        <Preview aria-hidden="true">
          <Phone>
            <PhoneScreen>
              <DemoGuestScreen />
            </PhoneScreen>
          </Phone>
        </Preview>
        <StartButton type="button" onClick={onStart}>
          {DEMO_MOBILE_INTRO.button}
        </StartButton>
      </Body>
    </Container>
  );
}

export default DemoMobileIntro;
