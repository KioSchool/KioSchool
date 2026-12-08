import styled from '@emotion/styled';
import { ReactNode } from 'react';
import { OnboardingColor } from '@resources/colors';

const Button = styled.button`
  flex-shrink: 0;
  border: none;
  background: none;
  padding: 4px 8px;
  font-size: 13px;
  color: ${OnboardingColor.EYEBROW_TEXT};
  cursor: pointer;
  text-decoration: underline;
  white-space: nowrap;
`;

interface OnboardingTextButtonProps {
  children: ReactNode;
  onClick: () => void;
}

function OnboardingTextButton({ children, onClick }: OnboardingTextButtonProps) {
  return (
    <Button type="button" onClick={onClick}>
      {children}
    </Button>
  );
}

export default OnboardingTextButton;
