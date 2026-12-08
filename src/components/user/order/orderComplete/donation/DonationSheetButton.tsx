import styled from '@emotion/styled';
import NewCommonButton, { CustomButtonSize } from '@components/common/button/NewCommonButton';

const SHEET_BUTTON_SIZE: CustomButtonSize = { height: 54, font: 17, borderRadius: 14 };

const FullWidthButton = styled(NewCommonButton)`
  width: 100%;
`;

type DonationSheetButtonProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'color' | 'type'>;

function DonationSheetButton(props: DonationSheetButtonProps) {
  return <FullWidthButton type="button" customSize={SHEET_BUTTON_SIZE} {...props} />;
}

export default DonationSheetButton;
