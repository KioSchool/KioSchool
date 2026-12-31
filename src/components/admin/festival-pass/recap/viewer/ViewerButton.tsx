import NewCommonButton, { CustomColorTheme } from '@components/common/button/NewCommonButton';
import { Color } from '@resources/colors';

type ViewerButtonVariant = 'primary' | 'outline' | 'slate' | 'light';

const OUTLINE_BORDER = '1px solid rgba(255, 255, 255, 0.45)';
const LIGHT_BORDER = '1px solid #d3dbe0';

const VARIANT_COLORS: Record<ViewerButtonVariant, CustomColorTheme> = {
  primary: {},
  outline: { background: 'transparent', color: Color.WHITE, border: OUTLINE_BORDER, hoverBackground: 'rgba(255, 255, 255, 0.1)', hoverBorder: OUTLINE_BORDER },
  slate: { background: '#333d4b', color: Color.WHITE, border: 'none', hoverBackground: '#414b59' },
  light: { background: Color.WHITE, color: Color.TEXT_DEFAULT, border: LIGHT_BORDER, hoverBackground: Color.LIGHT_GREY, hoverBorder: LIGHT_BORDER },
};

interface ViewerButtonProps extends Omit<React.ComponentProps<typeof NewCommonButton>, 'customColors' | 'customSize' | 'color' | 'size'> {
  width: number;
  height: number;
  font?: number;
  variant?: ViewerButtonVariant;
}

function ViewerButton({ width, height, font = 15, variant = 'primary', ...props }: ViewerButtonProps) {
  return (
    <NewCommonButton
      type="button"
      gap={8}
      customSize={{ width, height, font, borderRadius: height / 2, padding: 0 }}
      customColors={VARIANT_COLORS[variant]}
      {...props}
    />
  );
}

export default ViewerButton;
