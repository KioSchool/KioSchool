import styled from '@emotion/styled';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

const Container = styled.div`
  width: 100%;
  min-height: 43px;
  padding: 8px 12px;
  box-sizing: border-box;
  border: 1.5px dashed ${Color.KIO_ORANGE};
  border-radius: 8px;
  font-size: 13px;
  color: ${Color.TEXT_HINT};
  text-align: center;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

interface PreviewEmptySlotProps {
  text: string;
}

function PreviewEmptySlot({ text }: PreviewEmptySlotProps) {
  return <Container>{text}</Container>;
}

export default PreviewEmptySlot;
