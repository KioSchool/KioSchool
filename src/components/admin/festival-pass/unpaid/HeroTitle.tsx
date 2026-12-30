import styled from '@emotion/styled';
import { Color } from '@resources/colors';
import type { HeroCopy } from './heroStory';

const Title = styled.h2`
  margin: 0;
  color: ${Color.WHITE};
  font-size: 40px;
  font-weight: 700;
  line-height: 54px;
`;

const Line = styled.span`
  display: block;
`;

const Accent = styled.span`
  color: ${Color.KIO_ORANGE};
`;

interface HeroTitleProps {
  lines: HeroCopy['titleLines'];
}

function HeroTitle({ lines }: HeroTitleProps) {
  return (
    <Title>
      {lines.map(({ text, accent, rest }) => (
        <Line key={`${text}${accent}`}>
          {text}
          {accent && <Accent>{accent}</Accent>}
          {rest}
        </Line>
      ))}
    </Title>
  );
}

export default HeroTitle;
