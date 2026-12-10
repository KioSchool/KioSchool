import styled from '@emotion/styled';
import { Color } from '@resources/colors';

const AuthSubmitButton = styled.button`
  width: 100%;
  height: 52px;
  border: none;
  border-radius: 8px;
  background: ${Color.KIO_ORANGE};
  color: ${Color.WHITE};
  font-family: inherit;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;

  &:hover:enabled {
    background: ${Color.KIO_ORANGE_DARK};
  }

  &:disabled {
    background: ${Color.BORDER_GREY};
    color: ${Color.TEXT_HINT};
    cursor: default;
  }
`;

export default AuthSubmitButton;
