import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';
import { rowFlex } from '@styles/flexStyles';
import { Color } from '@resources/colors';

const DOT_DELAYS_SECONDS = [0, 0.2, 0.4, 0.6];

const bounce = keyframes`
  0%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-20px);
  }
`;

const DotsContainer = styled.div`
  gap: 8px;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const Dot = styled.div<{ delay: number }>`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: ${Color.KIO_ORANGE};
  animation: ${bounce} 1s infinite ease-in-out;
  animation-delay: ${(props) => props.delay}s;
`;

function LoadingDots() {
  return (
    <DotsContainer>
      {DOT_DELAYS_SECONDS.map((delay) => (
        <Dot key={delay} delay={delay} />
      ))}
    </DotsContainer>
  );
}

export default LoadingDots;
