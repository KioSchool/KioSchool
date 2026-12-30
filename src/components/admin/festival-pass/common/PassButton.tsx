import { match } from 'ts-pattern';
import NewCommonButton, { CustomColorTheme } from '@components/common/button/NewCommonButton';
import { Color, FestivalPassColor } from '@resources/colors';

type PassButtonVariant = 'primary' | 'outline' | 'dark' | 'plain';

const OUTLINE_BORDER = `1px solid ${Color.KIO_ORANGE}`;

const getColors = (variant: PassButtonVariant): CustomColorTheme =>
  match(variant)
    .with('primary', () => ({}))
    .with('outline', () => ({
      background: 'transparent',
      color: Color.KIO_ORANGE_DARK,
      border: OUTLINE_BORDER,
      hoverBackground: FestivalPassColor.TINT,
      hoverBorder: OUTLINE_BORDER,
    }))
    .with('dark', () => ({ background: FestivalPassColor.DARK, color: Color.WHITE, hoverBackground: FestivalPassColor.DARK_SURFACE }))
    .with('plain', () => ({
      background: Color.WHITE,
      color: FestivalPassColor.TEXT,
      border: `1px solid ${Color.HEAVY_GREY}`,
      hoverBackground: FestivalPassColor.SURFACE,
    }))
    .exhaustive();

interface PassButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'color'> {
  width: number;
  height: number;
  font?: number;
  variant?: PassButtonVariant;
  isLoading?: boolean;
}

function PassButton({ width, height, font = 14, variant = 'primary', type = 'button', ...props }: PassButtonProps) {
  return (
    <NewCommonButton type={type} customSize={{ width, height, font, borderRadius: height / 2, padding: 0 }} customColors={getColors(variant)} {...props} />
  );
}

export default PassButton;
