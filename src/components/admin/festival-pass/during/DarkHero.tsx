import { ReactNode } from 'react';
import styled from '@emotion/styled';
import PassBadge from '@components/admin/festival-pass/common/PassBadge';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

const Container = styled.section`
  width: 100%;
  box-sizing: border-box;
  padding: 40px;
  gap: 40px;
  border-radius: 24px;
  background: ${FestivalPassColor.DARK};
  color: ${Color.WHITE};
  word-break: keep-all;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const Main = styled.div`
  flex: 1;
  min-width: 0;
  align-self: stretch;
  gap: 18px;
  ${colFlex({ align: 'start' })}
`;

const Title = styled.h2`
  margin: 0;
  font-size: 42px;
  line-height: 58px;
`;

const Subtitle = styled.p`
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.5;
`;

const Description = styled.p`
  margin: 0;
  color: ${FestivalPassColor.DARK_TEXT};
  font-size: 17px;
  line-height: 30px;
  white-space: pre-line;
`;

interface DarkHeroProps {
  title: ReactNode;
  subtitle?: string;
  description: string;
  footer?: ReactNode;
  children: ReactNode;
}

function DarkHero({ title, subtitle, description, footer, children }: DarkHeroProps) {
  return (
    <Container>
      <Main>
        <PassBadge>축제 패스</PassBadge>
        <Title>{title}</Title>
        {subtitle && <Subtitle>{subtitle}</Subtitle>}
        <Description>{description}</Description>
        {footer}
      </Main>
      {children}
    </Container>
  );
}

export default DarkHero;
