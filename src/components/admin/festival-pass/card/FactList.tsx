import styled from '@emotion/styled';
import { FestivalPassColor } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

const Container = styled.dl`
  margin: 0;
  padding: 6px 16px;
  border-radius: 12px;
  background: ${FestivalPassColor.SURFACE};
`;

const Row = styled.div`
  padding: 10px 0;
  gap: 16px;
  font-size: 15px;
  line-height: 1.4;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const Label = styled.dt`
  color: ${FestivalPassColor.SUB_TEXT};
`;

const Value = styled.dd<{ isAccent: boolean }>`
  margin: 0;
  color: ${({ isAccent }) => (isAccent ? FestivalPassColor.ACCENT_TEXT : FestivalPassColor.TEXT)};
  font-weight: 700;
  text-align: right;
`;

export interface Fact {
  label: string;
  value: string;
  isAccent?: boolean;
}

interface FactListProps {
  facts: Fact[];
}

function FactList({ facts }: FactListProps) {
  return (
    <Container>
      {facts.map(({ label, value, isAccent = false }) => (
        <Row key={label}>
          <Label>{label}</Label>
          <Value isAccent={isAccent}>{value}</Value>
        </Row>
      ))}
    </Container>
  );
}

export default FactList;
