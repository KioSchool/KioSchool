import { ReactNode } from 'react';
import styled from '@emotion/styled';
import { colFlex } from '@styles/flexStyles';

const Container = styled.div`
  width: 100%;
  gap: 20px;
  ${colFlex()}
`;

interface ViewStackProps {
  children: ReactNode;
}

function ViewStack({ children }: ViewStackProps) {
  return <Container>{children}</Container>;
}

export default ViewStack;
