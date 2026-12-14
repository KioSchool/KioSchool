import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';
import { Color } from '@resources/colors';

const CONFETTI_COUNT = 12;

const confettiFall = keyframes`
  0% { transform: translateY(-14px) rotate(0deg); opacity: 0; }
  12% { opacity: 1; }
  100% { transform: translateY(96px) rotate(320deg); opacity: 0; }
`;

const Container = styled.div`
  position: absolute;
  top: 6px;
  left: 0;
  right: 0;
  height: 0;
  z-index: 1;
  pointer-events: none;
`;

const ConfettiPiece = styled.i`
  position: absolute;
  top: 0;
  width: 6px;
  height: 10px;
  border-radius: 1px;
  animation: ${confettiFall} 900ms ease-in forwards;

  &:nth-of-type(1) {
    left: 6%;
    background: ${Color.KIO_ORANGE};
    animation-delay: 0ms;
  }
  &:nth-of-type(2) {
    left: 15%;
    background: ${Color.GREEN};
    animation-delay: 90ms;
  }
  &:nth-of-type(3) {
    left: 24%;
    background: ${Color.BLUE};
    animation-delay: 30ms;
  }
  &:nth-of-type(4) {
    left: 33%;
    background: ${Color.KIO_ORANGE_DARK};
    animation-delay: 150ms;
  }
  &:nth-of-type(5) {
    left: 42%;
    background: ${Color.RED};
    animation-delay: 60ms;
  }
  &:nth-of-type(6) {
    left: 50%;
    background: ${Color.KIO_ORANGE};
    animation-delay: 180ms;
  }
  &:nth-of-type(7) {
    left: 58%;
    background: ${Color.GREEN};
    animation-delay: 10ms;
  }
  &:nth-of-type(8) {
    left: 66%;
    background: ${Color.BLUE};
    animation-delay: 120ms;
  }
  &:nth-of-type(9) {
    left: 75%;
    background: ${Color.KIO_ORANGE_DARK};
    animation-delay: 45ms;
  }
  &:nth-of-type(10) {
    left: 84%;
    background: ${Color.RED};
    animation-delay: 165ms;
  }
  &:nth-of-type(11) {
    left: 90%;
    background: ${Color.KIO_ORANGE};
    animation-delay: 75ms;
  }
  &:nth-of-type(12) {
    left: 96%;
    background: ${Color.GREEN};
    animation-delay: 135ms;
  }
`;

function DonationConfetti() {
  return (
    <Container aria-hidden>
      {Array.from({ length: CONFETTI_COUNT }).map((_, index) => (
        <ConfettiPiece key={index} />
      ))}
    </Container>
  );
}

export default DonationConfetti;
