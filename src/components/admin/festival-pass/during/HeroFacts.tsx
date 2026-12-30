import styled from '@emotion/styled';
import { Color, FestivalPassColor } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

const Container = styled.dl`
  flex-shrink: 0;
  width: 400px;
  box-sizing: border-box;
  margin: 0;
  padding: 18px 24px;
  border-radius: 14px;
  background: ${FestivalPassColor.DARK_SURFACE};
`;

const Row = styled.div`
  padding: 8px 0;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const Label = styled.dt`
  color: ${FestivalPassColor.DARK_TEXT};
  font-size: 14px;
`;

const Value = styled.dd`
  margin: 0;
  color: ${Color.WHITE};
  font-size: 17px;
  font-weight: 700;
`;

export interface HeroFact {
  label: string;
  value: string;
}

interface HeroFactsProps {
  facts: HeroFact[];
}

function HeroFacts({ facts }: HeroFactsProps) {
  return (
    <Container>
      {facts.map(({ label, value }) => (
        <Row key={label}>
          <Label>{label}</Label>
          <Value>{value}</Value>
        </Row>
      ))}
    </Container>
  );
}

export default HeroFacts;
