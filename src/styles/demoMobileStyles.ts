import { css } from '@emotion/react';
import { LANDING_BUTTON_VARIANT_STYLE, landingButtonBaseStyle } from './landingButtonStyles';

// 폰 체험 아래 버튼은 엄지가 닿는 자리라 랜딩 폰 버튼(44px)보다 크게 둔다
export const DEMO_MOBILE_BUTTON_HEIGHT_PX = 52;
const DEMO_MOBILE_SHORT_BUTTON_HEIGHT_PX = 46;

// 높이가 낮은 폰(아이폰 SE 667 등)은 재생 화면이 너무 작아지므로 글자·간격을 줄인다
export const DEMO_MOBILE_SHORT_SCREEN_QUERY = '@media (max-height: 760px)';

export const DEMO_MOBILE_NARROW_SCREEN_QUERY = '@media (max-width: 360px)';

const shortButtonStyle = css`
  ${DEMO_MOBILE_SHORT_SCREEN_QUERY} {
    height: ${DEMO_MOBILE_SHORT_BUTTON_HEIGHT_PX}px;
  }
`;

export const demoMobilePrimaryButtonStyle = css`
  ${landingButtonBaseStyle}
  ${LANDING_BUTTON_VARIANT_STYLE.primary}
  flex: none;
  height: ${DEMO_MOBILE_BUTTON_HEIGHT_PX}px;
  padding: 0 16px;
  font-size: 16px;
  ${shortButtonStyle}
`;

export const demoMobileOutlineButtonStyle = css`
  ${landingButtonBaseStyle}
  ${LANDING_BUTTON_VARIANT_STYLE.outline}
  flex: none;
  height: ${DEMO_MOBILE_BUTTON_HEIGHT_PX}px;
  padding: 0 16px;
  font-size: 16px;
  ${shortButtonStyle}
`;

export const demoMobileGhostOnDarkButtonStyle = css`
  ${landingButtonBaseStyle}
  ${LANDING_BUTTON_VARIANT_STYLE.outlineOnDark}
  flex: none;
  height: ${DEMO_MOBILE_BUTTON_HEIGHT_PX}px;
  padding: 0 12px;
  font-size: 16px;
  ${shortButtonStyle}
`;
