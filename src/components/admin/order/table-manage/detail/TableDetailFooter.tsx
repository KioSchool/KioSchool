import { useRef } from 'react';
import styled from '@emotion/styled';
import OnboardingActionGuide from '@components/admin/order/table-manage/common/OnboardingActionGuide';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

type FooterVariant = 'start' | 'end';

// 패널이 overflow: hidden이라 바깥 링이 잘린다. 안쪽 링으로 누를 버튼을 표시한다.
const HIGHLIGHT_RING: Record<FooterVariant, string> = {
  start: 'inset 0 0 0 3px rgba(255, 255, 255, 0.9)',
  end: 'inset 0 0 0 3px rgba(255, 145, 66, 0.7)',
};

function getHighlightRing(variant: FooterVariant, highlighted: boolean) {
  if (!highlighted) return 'none';

  return HIGHLIGHT_RING[variant];
}

const FooterButton = styled.button<{ variant: FooterVariant; highlighted?: boolean }>`
  width: 100%;
  box-shadow: ${({ variant, highlighted = false }) => getHighlightRing(variant, highlighted)};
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
  highlightStart?: boolean;
  highlightEnd?: boolean;
  highlightBill?: boolean;
}

function TableDetailFooter({
  hasSession,
  hasBill,
  onStart,
  onEnd,
  onOpenBill,
  highlightStart = false,
  highlightEnd = false,
  highlightBill = false,
}: TableDetailFooterProps) {
  const startRef = useRef<HTMLButtonElement>(null);
  const endRef = useRef<HTMLButtonElement>(null);
  const billRef = useRef<HTMLButtonElement>(null);

  if (!hasSession) {
    return (
      <FooterButton ref={startRef} type="button" variant="start" highlighted={highlightStart} onClick={onStart}>
        사용 시작
        <OnboardingActionGuide targetRef={startRef} active={highlightStart} />
      </FooterButton>
    );
  }

  if (!hasBill) {
    return (
      <FooterButton ref={endRef} type="button" variant="end" highlighted={highlightEnd} onClick={onEnd}>
        사용 종료
        <OnboardingActionGuide targetRef={endRef} active={highlightEnd} />
      </FooterButton>
    );
  }

  return (
    <FooterRow>
      <FooterButton ref={endRef} type="button" variant="end" highlighted={highlightEnd} onClick={onEnd}>
        사용 종료
        <OnboardingActionGuide targetRef={endRef} active={highlightEnd} />
      </FooterButton>
      <FooterButton ref={billRef} type="button" variant="start" highlighted={highlightBill} onClick={onOpenBill}>
        계산하기
        <OnboardingActionGuide targetRef={billRef} active={highlightBill} />
      </FooterButton>
    </FooterRow>
  );
}

export default TableDetailFooter;
