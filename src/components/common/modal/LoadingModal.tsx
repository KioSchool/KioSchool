import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';
import useGlobalLoadingVisible from '@hooks/common/useGlobalLoadingVisible';
import { rowFlex } from '@styles/flexStyles';
import { Color } from '@resources/colors';

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const Container = styled.div`
  z-index: 5002;
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(5px);
  animation: ${fadeIn} 150ms ease-out;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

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

function LoadingModal() {
  const visible = useGlobalLoadingVisible();

  if (!visible) return null;

  return (
    <Container>
      <DotsContainer>
        <Dot delay={0} />
        <Dot delay={0.2} />
        <Dot delay={0.4} />
        <Dot delay={0.6} />
      </DotsContainer>
    </Container>
  );
}

export default LoadingModal;
