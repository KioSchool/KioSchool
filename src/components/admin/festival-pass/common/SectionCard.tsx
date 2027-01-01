import { ReactNode } from 'react';
import styled from '@emotion/styled';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import PassBadge from './PassBadge';

const EXAMPLE_LABEL = '예시';

const Container = styled.section`
  position: relative;
  min-width: 0;
  box-sizing: border-box;
  padding: 28px;
  gap: 20px;
  border: 1px solid ${FestivalPassColor.LINE};
  border-radius: 20px;
  background: ${Color.WHITE};
  color: ${FestivalPassColor.TEXT};
  word-break: keep-all;
  ${colFlex({ align: 'stretch' })}
`;

const Watermark = styled.span`
  position: absolute;
  inset: 0;
  z-index: 1;
  color: rgba(25, 31, 40, 0.045);
  font-size: 180px;
  font-weight: 800;
  letter-spacing: -8px;
  pointer-events: none;
  user-select: none;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const Header = styled.header`
  min-height: 32px;
  gap: 12px;
  ${rowFlex({ justify: 'space-between', align: 'start' })}
`;

const TitleGroup = styled.div`
  gap: 4px;
  ${colFlex()}
`;

const TitleRow = styled.div`
  gap: 10px;
  ${rowFlex({ align: 'center' })}
`;

const Title = styled.h2<{ isLarge: boolean }>`
  margin: 0;
  font-size: ${({ isLarge }) => (isLarge ? 22 : 18)}px;
  font-weight: 700;
  line-height: 1.4;
`;

const Headline = styled.p`
  white-space: pre-line;
  margin: 4px 0 0;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.4;
`;

const Description = styled.p`
  margin: 0;
  color: ${FestivalPassColor.SUB_TEXT};
  font-size: 16px;
  line-height: 1.5;
`;

interface SectionCardProps {
  title: string;
  children: ReactNode;
  headline?: string;
  description?: string;
  rightAction?: ReactNode;
  isLargeTitle?: boolean;
  isExample?: boolean;
}

function SectionCard({ title, children, headline, description, rightAction, isLargeTitle = false, isExample = false }: SectionCardProps) {
  return (
    <Container>
      <Header>
        <TitleGroup>
          <TitleRow>
            <Title isLarge={isLargeTitle}>{title}</Title>
            {isExample && <PassBadge tone="dark">{EXAMPLE_LABEL}</PassBadge>}
          </TitleRow>
          {headline && <Headline>{headline}</Headline>}
          {description && <Description>{description}</Description>}
        </TitleGroup>
        {rightAction}
      </Header>
      {children}
      {isExample && <Watermark aria-hidden="true">{EXAMPLE_LABEL}</Watermark>}
    </Container>
  );
}

export default SectionCard;
