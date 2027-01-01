import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

const ROLLING_DIGITS = ['7', '2', '5', '0', '8', '3', '6', '1', '9', '4'];
const BUMP_MS = 250;

const roll = keyframes`
  from { transform: translateY(0); }
`;

const bump = keyframes`
  50% { transform: scale(1.06); }
`;

const Container = styled.span<{ size: number; stopMs: number }>`
  width: ${({ size }) => size * 1.7}px;
  height: ${({ size }) => size * 1.95}px;
  overflow: hidden;
  border-radius: 16px;
  background: ${Color.WHITE};
  color: ${FestivalPassColor.RECAP_PINK};
  animation: ${bump} ${BUMP_MS}ms ease-out ${({ stopMs }) => stopMs}ms;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Strip = styled.span<{ stopMs: number }>`
  height: 100%;
  transform: translateY(-${ROLLING_DIGITS.length * 100}%);
  animation: ${roll} ${({ stopMs }) => stopMs}ms cubic-bezier(0.3, 0.4, 0.4, 1);
  ${colFlex()}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Cell = styled.span`
  flex: none;
  width: 100%;
  height: 100%;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

interface RollingBoxProps {
  size: number;
  order: number;
  stopMs: number;
}

function RollingBox({ size, order, stopMs }: RollingBoxProps) {
  const digits = [...ROLLING_DIGITS.slice(order), ...ROLLING_DIGITS.slice(0, order)];

  return (
    <Container size={size} stopMs={stopMs}>
      <Strip stopMs={stopMs}>
        {digits.map((digit) => (
          <Cell key={digit} aria-hidden>
            {digit}
          </Cell>
        ))}
        <Cell>?</Cell>
      </Strip>
    </Container>
  );
}

export default RollingBox;
