import styled from '@emotion/styled';
import { AnimatePresence, motion } from 'framer-motion';
import useGlobalLoadingVisible from '@hooks/common/useGlobalLoadingVisible';
import LoadingDots from '@components/common/LoadingDots';
import { rowFlex } from '@styles/flexStyles';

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
          <LoadingDots />
        </MotionContainer>
      )}
    </AnimatePresence>
  );
}

export default LoadingModal;
