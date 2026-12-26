import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const ButtonSpinner = styled.span`
  position: absolute;
  top: calc(50% - 0.6em);
  left: calc(50% - 0.6em);
  width: 1.2em;
  height: 1.2em;
  box-sizing: border-box;
  border: 2px solid currentColor;
  border-top-color: transparent;
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`;

export default ButtonSpinner;
