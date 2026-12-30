import styled from '@emotion/styled';
import { FestivalPassColor } from '@resources/colors';

const Container = styled.p`
  margin: 0;
  padding: 12px 16px;
  border-radius: 10px;
  background: ${FestivalPassColor.TINT};
  color: ${FestivalPassColor.TEXT};
  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
`;

interface TipBoxProps {
  children: string;
}

function TipBox({ children }: TipBoxProps) {
  return <Container>{children}</Container>;
}

export default TipBox;
