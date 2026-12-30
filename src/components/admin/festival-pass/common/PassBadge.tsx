import styled from '@emotion/styled';
import { Color, FestivalPassColor } from '@resources/colors';

type PassBadgeTone = 'orange' | 'dark' | 'tint' | 'grey' | 'muted';

const TONE_COLORS: Record<PassBadgeTone, { background: string; color: string }> = {
  orange: { background: Color.KIO_ORANGE, color: Color.WHITE },
  dark: { background: FestivalPassColor.DARK, color: Color.WHITE },
  tint: { background: FestivalPassColor.TINT, color: FestivalPassColor.ACCENT_TEXT },
  grey: { background: Color.TEXT_DEFAULT, color: Color.WHITE },
  muted: { background: FestivalPassColor.FREE_HEAD, color: FestivalPassColor.SUB_TEXT },
};

const Badge = styled.span<{ tone: PassBadgeTone; isLarge: boolean }>`
  display: inline-block;
  flex-shrink: 0;
  padding: ${({ isLarge }) => (isLarge ? '6px 16px' : '4px 10px')};
  border-radius: 100px;
  background: ${({ tone }) => TONE_COLORS[tone].background};
  color: ${({ tone }) => TONE_COLORS[tone].color};
  font-size: ${({ isLarge }) => (isLarge ? 16 : 12)}px;
  font-weight: 700;
  line-height: 1.4;
  white-space: nowrap;
`;

interface PassBadgeProps {
  children: string;
  tone?: PassBadgeTone;
  isLarge?: boolean;
}

function PassBadge({ children, tone = 'orange', isLarge = false }: PassBadgeProps) {
  return (
    <Badge tone={tone} isLarge={isLarge}>
      {children}
    </Badge>
  );
}

export default PassBadge;
