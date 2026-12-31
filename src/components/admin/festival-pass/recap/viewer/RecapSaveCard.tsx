import { ReactNode } from 'react';
import styled from '@emotion/styled';
import { Color, LandingColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

const Container = styled.section`
  width: 264px;
  gap: 16px;
  ${colFlex()}
`;

const Media = styled.div`
  position: relative;
  height: var(--recap-media-height);
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const Name = styled.h3`
  margin: 0 0 4px;
  color: ${Color.WHITE};
  font-size: 20px;
  line-height: 1.4;
`;

const Note = styled.p`
  margin: 0;
  color: ${LandingColor.DARK_SUB_TEXT};
  font-size: 15px;
  line-height: 1.5;
`;

const Text = styled.div``;

interface RecapSaveCardProps {
  name: string;
  note: string;
  media: ReactNode;
  children: ReactNode;
}

function RecapSaveCard({ name, note, media, children }: RecapSaveCardProps) {
  return (
    <Container>
      <Media>{media}</Media>
      <Text>
        <Name>{name}</Name>
        <Note>{note}</Note>
      </Text>
      {children}
    </Container>
  );
}

export default RecapSaveCard;
