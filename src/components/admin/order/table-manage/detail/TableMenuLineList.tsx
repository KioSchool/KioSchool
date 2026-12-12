import styled from '@emotion/styled';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { formatCurrency } from '@utils/formatNumber';
import { MenuLine } from '@utils/tableBill';

const Container = styled.div`
  width: 100%;
  ${colFlex()};
`;

const MenuRow = styled.div`
  width: 100%;
  box-sizing: border-box;
  padding: 10px 4px;
  border-bottom: 1px dashed ${Color.BORDER_GREY};
  ${rowFlex({ justify: 'space-between', align: 'center' })};
`;

const MenuName = styled.div`
  gap: 6px;
  font-size: 14px;
  font-weight: 700;
  color: ${Color.GREY};
  ${rowFlex({ align: 'center' })};
`;

const MenuQuantity = styled.span`
  font-size: 12px;
  font-weight: 400;
  color: ${Color.MUTED_GREY};
`;

const MenuAmount = styled.div`
  font-size: 14px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: ${Color.GREY};
`;

interface TableMenuLineListProps {
  lines: MenuLine[];
}

function TableMenuLineList({ lines }: TableMenuLineListProps) {
  return (
    <Container>
      {lines.map((line) => (
        <MenuRow key={line.productId}>
          <MenuName>
            {line.name}
            <MenuQuantity>{`${line.quantity}개`}</MenuQuantity>
          </MenuName>
          <MenuAmount>{formatCurrency(line.amount)}</MenuAmount>
        </MenuRow>
      ))}
    </Container>
  );
}

export default TableMenuLineList;
