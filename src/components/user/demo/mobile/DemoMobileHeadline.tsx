import styled from '@emotion/styled';
import { LandingColor } from '@resources/colors';
import { DEMO_MOBILE_SHORT_SCREEN_QUERY } from '@styles/demoMobileStyles';
import { colFlex } from '@styles/flexStyles';

const DESCRIPTION_LINE_HEIGHT = 1.5;
const DESCRIPTION_FONT_SIZE_PX = 15;
const SHORT_DESCRIPTION_FONT_SIZE_PX = 14;
const SHORT_TITLE_SIZE_STEP_PX = 4;

const Container = styled.div`
  flex: none;
  gap: 8px;
  word-break: keep-all;
  ${colFlex()}
`;

const Eyebrow = styled.span`
  font-size: 16px;
  font-weight: 700;
  color: ${LandingColor.ACCENT_TEXT};
`;

const Title = styled.h2<{ isDark: boolean; titleSize: number }>`
  margin: 0;
  font-size: ${({ titleSize }) => titleSize}px;
  font-weight: 700;
  line-height: 1.35;
  letter-spacing: -0.02em;
  color: ${({ isDark }) => (isDark ? '#ffffff' : LandingColor.TEXT)};

  ${DEMO_MOBILE_SHORT_SCREEN_QUERY} {
    font-size: ${({ titleSize }) => titleSize - SHORT_TITLE_SIZE_STEP_PX}px;
  }
`;

const TitleLine = styled.span`
  display: block;
`;

const Description = styled.p<{ isDark: boolean; reservedLines: number }>`
  min-height: ${({ reservedLines }) => reservedLines * DESCRIPTION_FONT_SIZE_PX * DESCRIPTION_LINE_HEIGHT}px;
  margin: 0;
  font-size: ${DESCRIPTION_FONT_SIZE_PX}px;
  line-height: ${DESCRIPTION_LINE_HEIGHT};
  color: ${({ isDark }) => (isDark ? LandingColor.DARK_SUB_TEXT : LandingColor.SUB_TEXT)};

  ${DEMO_MOBILE_SHORT_SCREEN_QUERY} {
    min-height: ${({ reservedLines }) => reservedLines * SHORT_DESCRIPTION_FONT_SIZE_PX * DESCRIPTION_LINE_HEIGHT}px;
    font-size: ${SHORT_DESCRIPTION_FONT_SIZE_PX}px;
  }
`;

interface DemoMobileHeadlineProps {
  titleLines: string[];
  eyebrow?: string;
  description?: string;
  titleId?: string;
  titleSize?: number;
  isDark?: boolean;
  reservedDescriptionLines?: number;
}

function DemoMobileHeadline({
  titleLines,
  eyebrow,
  description,
  titleId,
  titleSize = 28,
  isDark = false,
  reservedDescriptionLines = 0,
}: DemoMobileHeadlineProps) {
  return (
    <Container>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Title id={titleId} isDark={isDark} titleSize={titleSize}>
        {titleLines.map((line) => (
          <TitleLine key={line}>{`${line} `}</TitleLine>
        ))}
      </Title>
      {description && (
        <Description isDark={isDark} reservedLines={reservedDescriptionLines}>
          {description}
        </Description>
      )}
    </Container>
  );
}

export default DemoMobileHeadline;
