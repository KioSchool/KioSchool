import styled from '@emotion/styled';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

const Button = styled.button<{ size: number; isOnLight: boolean }>`
  flex-shrink: 0;
  width: ${({ size }) => size}px;
  height: ${({ size }) => size}px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: ${({ isOnLight }) => (isOnLight ? 'rgba(26, 26, 26, 0.1)' : 'rgba(255, 255, 255, 0.16)')};
  color: ${({ isOnLight }) => (isOnLight ? '#1a1a1a' : Color.WHITE)};
  cursor: pointer;
  ${rowFlex({ justify: 'center', align: 'center' })}

  &:hover {
    background: ${({ isOnLight }) => (isOnLight ? 'rgba(26, 26, 26, 0.2)' : 'rgba(255, 255, 255, 0.28)')};
  }

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }
`;

interface RoundIconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  'aria-label': string;
  size: number;
  isOnLight?: boolean;
}

function RoundIconButton({ size, isOnLight = false, ...props }: RoundIconButtonProps) {
  return <Button type="button" size={size} isOnLight={isOnLight} {...props} />;
}

export default RoundIconButton;
