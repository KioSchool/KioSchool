import styled from '@emotion/styled';
import { match } from 'ts-pattern';
import { ADMIN_ROUTES } from '@constants/routes';
import { GA_EVENT } from '@constants/analytics';
import { LANDING_BUTTON_LABEL, SEND_TO_PC_COPY } from '@constants/data/landingContent';
import useMarketingLoginStatus from '@hooks/useMarketingLoginStatus';
import { LandingColor } from '@resources/colors';
import { mobileMediaQuery } from '@styles/globalStyles';
import { LandingButtonSize } from '@styles/landingButtonStyles';
import { trackEvent } from '@utils/analytics';
import LandingLinkButton from './LandingLinkButton';
import LandingSendToPcButton from './LandingSendToPcButton';

const ADMIN_HOME_LABEL = '어드민 홈으로';

const HINT_COLOR = {
  onLight: LandingColor.SUB_TEXT,
  onDark: LandingColor.DARK_SUB_TEXT,
} as const;

export type LandingSendToPcHintTone = keyof typeof HINT_COLOR;

// 320px대 폰에서는 14px이면 둘째 문장이 한 줄에 다 안 들어가 문장 중간에서 끊긴다
const NARROW_PHONE_QUERY = '@media (max-width: 359px)';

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

const Hint = styled.p<{ tone: LandingSendToPcHintTone }>`
  margin: -2px 0 6px;
  font-size: 14px;
  line-height: 1.5;
  text-align: center;
  white-space: pre-line;
  word-break: keep-all;
  color: ${({ tone }) => HINT_COLOR[tone]};

  ${NARROW_PHONE_QUERY} {
    font-size: 13px;
  }
`;

interface LandingStartButtonProps {
  location: string;
  size?: LandingButtonSize;
  mobileHintTone?: LandingSendToPcHintTone;
}

function LandingStartButton({ location, size = 'medium', mobileHintTone }: LandingStartButtonProps) {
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
        {mobileHintTone && <Hint tone={mobileHintTone}>{SEND_TO_PC_COPY.hint}</Hint>}
      </MobileSendToPc>
    </Container>
  );
}

export default LandingStartButton;
