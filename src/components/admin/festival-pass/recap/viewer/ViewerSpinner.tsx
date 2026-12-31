import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';
import { Color } from '@resources/colors';

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const ViewerSpinner = styled.span`
  flex-shrink: 0;
  width: 52px;
  height: 52px;
  box-sizing: border-box;
  border: 5px solid rgba(255, 255, 255, 0.22);
  border-top-color: ${Color.KIO_ORANGE};
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`;

export default ViewerSpinner;
