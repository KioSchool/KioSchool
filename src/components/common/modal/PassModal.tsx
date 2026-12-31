import { ReactNode, useEffect } from 'react';
import { createPortal } from 'react-dom';
import styled from '@emotion/styled';
import { RiCloseLine } from '@remixicon/react';
import { MODAL_ROOT_KEY } from '@hooks/useModal';
import { Color, FestivalPassColor } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  padding: 24px;
  overflow-y: auto;
  background: rgba(0, 0, 0, 0.5);
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const Dialog = styled.div<{ width: number }>`
  position: relative;
  width: ${({ width }) => width}px;
  max-width: 100%;
  box-sizing: border-box;
  margin: auto;
  border-radius: 20px;
  background: ${Color.WHITE};
  color: ${FestivalPassColor.TEXT};
  word-break: keep-all;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 16px;
  right: 20px;
  z-index: 1;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  background: none;
  color: ${FestivalPassColor.CAPTION};
  cursor: pointer;
  ${rowFlex({ justify: 'center', align: 'center' })}

  &:hover {
    color: ${FestivalPassColor.TEXT};
  }
`;

interface PassModalProps {
  title: string;
  width: number;
  children: ReactNode;
  onClose: () => void;
  showCloseButton?: boolean;
}

function PassModal({ title, width, children, onClose, showCloseButton = true }: PassModalProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return createPortal(
    <Overlay role="presentation">
      <Dialog role="dialog" aria-modal="true" aria-label={title} width={width}>
        {showCloseButton && (
          <CloseButton type="button" aria-label="닫기" onClick={onClose}>
            <RiCloseLine size={24} />
          </CloseButton>
        )}
        {children}
      </Dialog>
    </Overlay>,
    document.getElementById(MODAL_ROOT_KEY) as HTMLElement,
  );
}

export default PassModal;
