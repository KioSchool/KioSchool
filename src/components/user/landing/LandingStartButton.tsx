import styled from '@emotion/styled';
import { match } from 'ts-pattern';
import { ADMIN_ROUTES } from '@constants/routes';
import { GA_EVENT } from '@constants/analytics';
import { LANDING_BUTTON_LABEL } from '@constants/data/landingContent';
import useMarketingLoginStatus from '@hooks/useMarketingLoginStatus';
import { mobileMediaQuery } from '@styles/globalStyles';
import { LandingButtonSize } from '@styles/landingButtonStyles';
import { trackEvent } from '@utils/analytics';
import LandingLinkButton from './LandingLinkButton';
import LandingSendToPcButton from './LandingSendToPcButton';

const ADMIN_HOME_LABEL = '어드민 홈으로';

const Container = styled.div`
  display: contents;
`;

const PcStart = styled.div`
  display: contents;

  ${mobileMediaQuery} {
    display: none;
  }
`;

// 가입·주점 관리 화면은 폰에서 'PC에서 이용해주세요'만 떠서, 폰에서는 링크를 PC로 넘기는 버튼을 대신 둔다. 랜딩은 미리 그려 두는 페이지라 JS가 아닌 CSS로 가른다
const MobileSendToPc = styled.div`
  display: none;

  ${mobileMediaQuery} {
    display: contents;
  }
`;

interface LandingStartButtonProps {
  location: string;
  size?: LandingButtonSize;
}

function LandingStartButton({ location, size = 'medium' }: LandingStartButtonProps) {
  const isLoggedIn = useMarketingLoginStatus();
  const { label, eventLabel } = match(isLoggedIn)
    .with(true, () => ({ label: ADMIN_HOME_LABEL, eventLabel: 'admin_home' }))
    .otherwise(() => ({ label: LANDING_BUTTON_LABEL.START, eventLabel: 'start_free' }));

  const handleClick = () => {
    trackEvent(GA_EVENT.CTA_CLICK, { location, label: eventLabel });
  };

  return (
    <Container>
      <PcStart>
        <LandingLinkButton to={ADMIN_ROUTES.HOME} label={label} size={size} onClick={handleClick} />
      </PcStart>
      <MobileSendToPc>
        <LandingSendToPcButton location={location} size={size} />
      </MobileSendToPc>
    </Container>
  );
}

export default LandingStartButton;
