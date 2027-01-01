import { ReactNode } from 'react';
import styled from '@emotion/styled';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

const Container = styled.div`
  gap: 12px;
  flex-wrap: wrap;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const Title = styled.h2`
  margin: 0;
  color: ${Color.TEXT_STRONG};
  font-size: 19px;
  line-height: 1.5;
`;

interface PassAdminSectionHeaderProps {
  title: string;
  children?: ReactNode;
}

function PassAdminSectionHeader({ title, children }: PassAdminSectionHeaderProps) {
  return (
    <Container>
      <Title>{title}</Title>
      {children}
    </Container>
  );
}

export default PassAdminSectionHeader;
