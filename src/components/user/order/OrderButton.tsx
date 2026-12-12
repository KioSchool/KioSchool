import styled from '@emotion/styled';
import { AnimatePresence, domAnimation, LazyMotion, m } from 'framer-motion';
import NewCommonButton from '@components/common/button/NewCommonButton';
import { rowFlex } from '@styles/flexStyles';
import { Color } from '@resources/colors';

const MotionContainer = styled(m.div)`
  position: fixed;
  bottom: max(24px, env(safe-area-inset-bottom));
  width: 100vw;
  z-index: 11;
  ${rowFlex({ justify: 'center', align: 'center' })};
`;

const OrderButtonSubContainer = styled.div`
  padding: 10px;
  border-radius: 20px;
  background: ${Color.WHITE};
  box-shadow: 0 16px 32px 0 rgba(194, 191, 172, 0.6);
`;

interface OrderButtonProps {
  showButton: boolean;
  buttonLabel: string;
  onClick?: () => void;
  disabled?: boolean;
}

function OrderButton({ showButton, buttonLabel, onClick, disabled }: OrderButtonProps) {
  return (
    // 기능을 따로 받다 실패하면 버튼이 initial(투명)에 멈춰 장바구니·주문으로 갈 수 없다
    <LazyMotion features={domAnimation}>
      <AnimatePresence>
        {showButton && (
          <MotionContainer
            className={'order-button-container'}
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            <OrderButtonSubContainer className={'order-button-sub-container'}>
              <NewCommonButton customSize={{ width: 290, height: 54, font: 17, borderRadius: 14 }} onClick={onClick} disabled={disabled}>
                {buttonLabel}
              </NewCommonButton>
            </OrderButtonSubContainer>
          </MotionContainer>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
}

export default OrderButton;
