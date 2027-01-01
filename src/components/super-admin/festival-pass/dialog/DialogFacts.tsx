import styled from '@emotion/styled';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

const List = styled.dl`
  margin: 0;
  padding: 16px 18px;
  gap: 10px;
  border-radius: 12px;
  background: #f7f8fa;
  ${colFlex()}
`;

const Row = styled.div`
  gap: 16px;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const Label = styled.dt`
  color: ${Color.TEXT_SUBTLE};
  font-size: 15px;
  white-space: nowrap;
`;

const Value = styled.dd`
  margin: 0;
  color: ${Color.TEXT_STRONG};
  font-size: 16px;
  font-weight: 700;
  text-align: right;
  overflow-wrap: anywhere;
`;

interface DialogFactsProps {
  facts: { label: string; value: string }[];
}

function DialogFacts({ facts }: DialogFactsProps) {
  return (
    <List>
      {facts.map(({ label, value }) => (
        <Row key={label}>
          <Label>{label}</Label>
          <Value>{value}</Value>
        </Row>
      ))}
    </List>
  );
}

export default DialogFacts;
