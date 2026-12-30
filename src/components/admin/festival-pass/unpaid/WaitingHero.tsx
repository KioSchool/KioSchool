import styled from '@emotion/styled';
import { ReactNode } from 'react';
import { FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import PassBadge from '@components/admin/festival-pass/common/PassBadge';
import HeroTitle from './HeroTitle';
import type { HeroCopy } from './heroStory';

const Container = styled.section`
  width: 100%;
  min-height: 452px;
  box-sizing: border-box;
  padding: 36px;
  gap: 32px;
  border-radius: 24px;
  background: ${FestivalPassColor.DARK};
  word-break: keep-all;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const Main = styled.div`
  gap: 20px;
  ${colFlex({ align: 'start' })}
`;

const Description = styled.p`
  margin: 0;
  color: ${FestivalPassColor.DARK_TEXT};
  font-size: 16px;
  line-height: 1.6;
`;

interface WaitingHeroProps {
  badge: string;
  titleLines: HeroCopy['titleLines'];
  description: string;
  children: ReactNode;
}

function WaitingHero({ badge, titleLines, description, children }: WaitingHeroProps) {
  return (
    <Container>
      <Main>
        <PassBadge>{badge}</PassBadge>
        <HeroTitle lines={titleLines} />
        <Description>{description}</Description>
      </Main>
      {children}
    </Container>
  );
}

export default WaitingHero;
