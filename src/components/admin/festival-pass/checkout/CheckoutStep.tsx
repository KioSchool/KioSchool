import styled from '@emotion/styled';
import { ReactNode } from 'react';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

const Container = styled.div`
  gap: 10px;
  ${colFlex()}
`;

const Header = styled.div`
  gap: 10px;
  ${rowFlex({ align: 'center' })}
`;

const Order = styled.span`
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: ${Color.KIO_ORANGE};
  color: ${Color.WHITE};
  font-size: 14px;
  font-weight: 700;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const Title = styled.h3`
  flex: 1;
  margin: 0;
  font-size: 16px;
`;

interface CheckoutStepProps {
  order: number;
  title: string;
  rightAction?: ReactNode;
  children: ReactNode;
}

function CheckoutStep({ order, title, rightAction, children }: CheckoutStepProps) {
  return (
    <Container>
      <Header>
        <Order>{order}</Order>
        <Title>{title}</Title>
        {rightAction}
      </Header>
      {children}
    </Container>
  );
}

export default CheckoutStep;
