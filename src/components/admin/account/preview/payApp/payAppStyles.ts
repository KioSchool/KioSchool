import styled from '@emotion/styled';
import { colFlex, rowFlex } from '@styles/flexStyles';

export const PAY_APP_COLOR = {
  BACKGROUND: '#17171c',
  FRAME: '#393943',
  TEXT: '#f4f4f6',
  TEXT_DIM: '#898992',
  KEY: '#d6d6db',
  CHIP_TEXT: '#b7b7bc',
  CHIP: '#25262c',
  TILE: '#2e3038',
  HOME_INDICATOR: '#5a5a64',
  KAKAOPAY_YELLOW: '#fee500',
} as const;

export const Screen = styled.div`
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 0 20px;
  color: ${PAY_APP_COLOR.TEXT};
  ${colFlex({ align: 'stretch' })}
`;

export const AppHeader = styled.div`
  position: relative;
  flex-shrink: 0;
  height: 52px;
  font-size: 22px;
  font-weight: 700;
  ${rowFlex({ align: 'center' })}
`;

export const HomeIndicator = styled.div`
  flex-shrink: 0;
  align-self: center;
  width: 120px;
  height: 8px;
  margin: 10px 0;
  border-radius: 4px;
  background: ${PAY_APP_COLOR.HOME_INDICATOR};
`;

export const SubmitButton = styled.div`
  flex-shrink: 0;
  height: 64px;
  font-size: 22px;
  font-weight: 700;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;
