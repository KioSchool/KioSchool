import styled from '@emotion/styled';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

const FooterButton = styled.button<{ variant: 'start' | 'end' }>`
  width: 100%;
  height: 52px;
  flex-shrink: 0;
  box-sizing: border-box;
  border: none;
  border-top: ${({ variant }) => (variant === 'end' ? `1px solid ${Color.BORDER_GREY}` : 'none')};
  font-size: 15px;
  font-weight: 800;
  letter-spacing: -0.01em;
  cursor: pointer;
  background-color: ${({ variant }) => (variant === 'end' ? Color.WHITE : Color.KIO_ORANGE)};
  color: ${({ variant }) => (variant === 'end' ? Color.TEXT_DEFAULT : Color.WHITE)};
  transition: background-color 0.15s ease-in-out;
  ${rowFlex({ justify: 'center', align: 'center' })};

  &:hover {
    background-color: ${({ variant }) => (variant === 'end' ? '#fcfcfc' : '#ffaf70')};
  }
`;

const FooterRow = styled.div`
  width: 100%;
  flex-shrink: 0;
  border-top: 1px solid ${Color.BORDER_GREY};
  ${rowFlex({ align: 'stretch' })};

  & > button {
    border-top: none;
  }

  & > button:first-of-type {
    width: 40%;
    border-right: 1px solid ${Color.BORDER_GREY};
  }

  & > button:last-of-type {
    flex: 1;
  }
`;

interface TableDetailFooterProps {
  hasSession: boolean;
  hasBill: boolean;
  onStart: () => void;
  onEnd: () => void;
  onOpenBill: () => void;
}

function TableDetailFooter({ hasSession, hasBill, onStart, onEnd, onOpenBill }: TableDetailFooterProps) {
  if (!hasSession) {
    return (
      <FooterButton type="button" variant="start" onClick={onStart}>
        사용 시작
      </FooterButton>
    );
  }

  if (!hasBill) {
    return (
      <FooterButton type="button" variant="end" onClick={onEnd}>
        사용 종료
      </FooterButton>
    );
  }

  return (
    <FooterRow>
      <FooterButton type="button" variant="end" onClick={onEnd}>
        사용 종료
      </FooterButton>
      <FooterButton type="button" variant="start" onClick={onOpenBill}>
        계산하기
      </FooterButton>
    </FooterRow>
  );
}

export default TableDetailFooter;
