import styled from '@emotion/styled';
import { RiSendPlaneLine } from '@remixicon/react';
import { SEND_TO_PC_COPY } from '@constants/data/landingContent';
import {
  LANDING_BUTTON_FORWARD_BLOCKED_PROPS,
  LANDING_BUTTON_SIZE_STYLE,
  LANDING_BUTTON_VARIANT_STYLE,
  LandingButtonSize,
  LandingButtonVariant,
  landingButtonBaseStyle,
  landingButtonMobileStyle,
} from '@styles/landingButtonStyles';
import { sendLandingLinkToPc } from '@utils/sendLinkToPc';

const Button = styled('button', { shouldForwardProp: (prop) => !LANDING_BUTTON_FORWARD_BLOCKED_PROPS.includes(prop) })<{
  variant: LandingButtonVariant;
  size: LandingButtonSize;
}>`
  ${landingButtonBaseStyle}
  ${({ variant }) => LANDING_BUTTON_VARIANT_STYLE[variant]}
  ${({ size }) => LANDING_BUTTON_SIZE_STYLE[size]}
  ${landingButtonMobileStyle}
`;

interface LandingSendToPcButtonProps {
  location: string;
  variant?: LandingButtonVariant;
  size?: LandingButtonSize;
}

function LandingSendToPcButton({ location, variant = 'primary', size = 'medium' }: LandingSendToPcButtonProps) {
  return (
    <Button type="button" variant={variant} size={size} onClick={() => sendLandingLinkToPc(location)}>
      <RiSendPlaneLine size={18} />
      {SEND_TO_PC_COPY.button}
    </Button>
  );
}

export default LandingSendToPcButton;
