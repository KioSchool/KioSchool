import { css } from '@emotion/react';
import { LANDING_BUTTON_VARIANT_STYLE, landingButtonBaseStyle } from './landingButtonStyles';

// 폰 체험 아래 버튼은 엄지가 닿는 자리라 랜딩 폰 버튼(44px)보다 크게 둔다
export const DEMO_MOBILE_BUTTON_HEIGHT_PX = 52;

export const demoMobilePrimaryButtonStyle = css`
  ${landingButtonBaseStyle}
  ${LANDING_BUTTON_VARIANT_STYLE.primary}
  flex: none;
  height: ${DEMO_MOBILE_BUTTON_HEIGHT_PX}px;
  padding: 0 16px;
  font-size: 16px;
`;

export const demoMobileGhostOnDarkButtonStyle = css`
  ${landingButtonBaseStyle}
  ${LANDING_BUTTON_VARIANT_STYLE.outlineOnDark}
  flex: none;
  height: ${DEMO_MOBILE_BUTTON_HEIGHT_PX}px;
  padding: 0 12px;
  font-size: 16px;
`;
