import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';
import { AnimatePresence, motion } from 'framer-motion';
import useGlobalLoadingVisible from '@hooks/common/useGlobalLoadingVisible';
import { rowFlex } from '@styles/flexStyles';
import { Color } from '@resources/colors';

const FADE_IN_SECONDS = 0.15;
const FADE_OUT_SECONDS = 0.2;

const MotionContainer = styled(motion.div)`
  z-index: 5002;
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(5px);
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

  return (
    <AnimatePresence>
      {visible && (
        <MotionContainer
          key="global-loading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: FADE_IN_SECONDS, ease: 'easeOut' } }}
          exit={{ opacity: 0, transition: { duration: FADE_OUT_SECONDS, ease: 'easeIn' } }}
        >
          <DotsContainer>
            <Dot delay={0} />
            <Dot delay={0.2} />
            <Dot delay={0.4} />
            <Dot delay={0.6} />
          </DotsContainer>
        </MotionContainer>
      )}
    </AnimatePresence>
  );
}

export default LoadingModal;
