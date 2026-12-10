import styled from '@emotion/styled';
import { Color } from '@resources/colors';

const AuthSideButton = styled.button`
  flex-shrink: 0;
  width: 104px;
  height: 48px;
  box-sizing: border-box;
  border: 1px solid ${Color.KIO_ORANGE};
  border-radius: 8px;
  background: ${Color.WHITE};
  color: ${Color.KIO_ORANGE_DARK};
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;

  &:hover:enabled {
    background: ${Color.KIO_ORANGE_FAINT};
  }

  &:disabled {
    border-color: ${Color.DISABLED_GREY};
    background: ${Color.LIGHT_GREY};
    color: ${Color.TEXT_HINT};
    cursor: default;
  }
`;

export default AuthSideButton;
