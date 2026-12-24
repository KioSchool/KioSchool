import { ReactNode } from 'react';
import styled from '@emotion/styled';
import { match } from 'ts-pattern';
import { colFlex } from '@styles/flexStyles';
import { CUSTOMER_SCREEN_WIDTH_PX } from '@constants/layout';
import { Color } from '@resources/colors';
import { PAY_APP_COLOR } from './payApp/payAppStyles';
import { PHONE_INNER_HEIGHT, PHONE_INNER_WIDTH, PREVIEW_SCALE, SCREEN_HEIGHT } from './previewConstants';

const getFrameColor = (dark: boolean) =>
  match(dark)
    .with(true, () => PAY_APP_COLOR.FRAME)
    .otherwise(() => Color.DISABLED_GREY);

const getScreenColor = (dark: boolean) =>
  match(dark)
    .with(true, () => PAY_APP_COLOR.BACKGROUND)
    .otherwise(() => Color.WHITE);

const Phone = styled.div<{ dark: boolean }>`
  box-sizing: border-box;
  width: 219px;
  height: 459px;
  padding: 3px;
  border-radius: 28px;
  border: 3px solid ${({ dark }) => getFrameColor(dark)};
  background: ${({ dark }) => getScreenColor(dark)};
  overflow: hidden;
`;

const PhoneScreen = styled.div`
  width: ${PHONE_INNER_WIDTH}px;
  height: ${PHONE_INNER_HEIGHT}px;
  border-radius: 22px;
  overflow: hidden;
`;

const Scaled = styled.div<{ dark: boolean }>`
  width: ${CUSTOMER_SCREEN_WIDTH_PX}px;
  height: ${SCREEN_HEIGHT}px;
  transform: scale(${PREVIEW_SCALE});
  transform-origin: top left;
  background: ${({ dark }) => getScreenColor(dark)};
  ${colFlex({ justify: 'space-between' })}
`;

interface ScaledPhoneProps {
  children: ReactNode;
  dark?: boolean;
}

function ScaledPhone({ children, dark = false }: ScaledPhoneProps) {
  return (
    <Phone dark={dark}>
      <PhoneScreen>
        <Scaled dark={dark}>{children}</Scaled>
      </PhoneScreen>
    </Phone>
  );
}

export default ScaledPhone;
