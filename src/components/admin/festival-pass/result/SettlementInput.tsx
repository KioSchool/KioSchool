import styled from '@emotion/styled';
import { Color, FestivalPassColor } from '@resources/colors';

const SettlementInput = styled.input`
  width: 100%;
  min-width: 0;
  height: 44px;
  box-sizing: border-box;
  padding: 0 14px;
  border: 1px solid #d1d6db;
  border-radius: 10px;
  background: ${Color.WHITE};
  color: ${FestivalPassColor.TEXT};
  font-family: inherit;
  font-size: 15px;

  &:focus {
    border-color: ${Color.KIO_ORANGE};
    outline: none;
  }

  &::placeholder {
    color: ${Color.TEXT_HINT};
  }
`;

export default SettlementInput;
