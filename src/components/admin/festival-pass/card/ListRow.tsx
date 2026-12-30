import { ReactNode } from 'react';
import styled from '@emotion/styled';
import { FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

const Container = styled.li`
  padding: 14px 0;
  gap: 12px;
  border-bottom: 1px solid ${FestivalPassColor.LINE};
  ${rowFlex({ justify: 'space-between', align: 'center' })}

  &:first-of-type {
    padding-top: 0;
  }

  &:last-of-type {
    padding-bottom: 0;
    border-bottom: none;
  }
`;

const TextGroup = styled.div`
  min-width: 0;
  gap: 2px;
  ${colFlex()}
`;

const Name = styled.strong`
  font-size: 15px;
  line-height: 1.5;
`;

const Caption = styled.span`
  color: ${FestivalPassColor.CAPTION};
  font-size: 13px;
  line-height: 1.5;
`;

interface ListRowProps {
  name: string;
  caption: string;
  children: ReactNode;
}

function ListRow({ name, caption, children }: ListRowProps) {
  return (
    <Container>
      <TextGroup>
        <Name>{name}</Name>
        <Caption>{caption}</Caption>
      </TextGroup>
      {children}
    </Container>
  );
}

export default ListRow;
