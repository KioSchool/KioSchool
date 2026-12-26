import styled from '@emotion/styled';
import { RiArrowLeftLine } from '@remixicon/react';
import { rowFlex } from '@styles/flexStyles';
import { PAY_APP_COLOR } from './payAppStyles';

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '00', '0'];

const Grid = styled.div<{ rowHeight: number }>`
  flex-shrink: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: ${({ rowHeight }) => rowHeight}px;
  color: ${PAY_APP_COLOR.KEY};
  font-size: 30px;
`;

const Key = styled.span`
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

interface PayAppKeypadProps {
  rowHeight: number;
}

function PayAppKeypad({ rowHeight }: PayAppKeypadProps) {
  return (
    <Grid rowHeight={rowHeight}>
      {KEYS.map((key) => (
        <Key key={key}>{key}</Key>
      ))}
      <Key>
        <RiArrowLeftLine size={30} />
      </Key>
    </Grid>
  );
}

export default PayAppKeypad;
