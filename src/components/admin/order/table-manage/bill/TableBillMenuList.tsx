import styled from '@emotion/styled';
import { colFlex } from '@styles/flexStyles';
import { formatCurrency } from '@utils/formatNumber';
import { MenuLine } from '@utils/tableBill';
import { BillAmount, BillLine, BillLineName, BillQuantity } from './billStyles';

const Container = styled.div`
  width: 100%;
  gap: 8px;
  ${colFlex()}
`;

interface TableBillMenuListProps {
  lines: MenuLine[];
}

function TableBillMenuList({ lines }: TableBillMenuListProps) {
  return (
    <Container>
      {lines.map((line) => (
        <BillLine key={line.productId}>
          <BillLineName>
            {line.name}
            <BillQuantity>{`${line.quantity}개`}</BillQuantity>
          </BillLineName>
          <BillAmount>{formatCurrency(line.amount)}</BillAmount>
        </BillLine>
      ))}
    </Container>
  );
}

export default TableBillMenuList;
