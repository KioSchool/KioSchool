import { ReactNode } from 'react';
import styled from '@emotion/styled';
import { RiCloseLine } from '@remixicon/react';
import RoundIconButton from '@components/common/button/RoundIconButton';
import { rowFlex } from '@styles/flexStyles';

const CLOSE_BUTTON_SIZE = 44;

const Container = styled.header`
  flex-shrink: 0;
  height: 84px;
  box-sizing: border-box;
  padding: 24px 44px 16px 40px;
  gap: 16px;
  ${rowFlex({ align: 'center' })}
`;

const Leading = styled.div`
  flex: 1;
  min-width: 0;
  font-size: 18px;
  font-weight: 700;
`;

interface ViewerHeaderProps {
  leading: ReactNode;
  isOnLight?: boolean;
  children?: ReactNode;
  onClose: () => void;
}

function ViewerHeader({ leading, isOnLight, children, onClose }: ViewerHeaderProps) {
  return (
    <Container>
      <Leading>{leading}</Leading>
      {children}
      <RoundIconButton aria-label="닫기" size={CLOSE_BUTTON_SIZE} isOnLight={isOnLight} onClick={onClose}>
        <RiCloseLine size={22} />
      </RoundIconButton>
    </Container>
  );
}

export default ViewerHeader;
