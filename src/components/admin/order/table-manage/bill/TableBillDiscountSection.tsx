import { useState } from 'react';
import styled from '@emotion/styled';
import { RiCloseLine } from '@remixicon/react';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { expandButtonStyle } from '@styles/buttonStyles';
import { formatCurrency } from '@utils/formatNumber';
import { BillDiscount } from '@utils/tableBill';
import TableBillDiscountForm from './TableBillDiscountForm';
import { BillAmount, BillLine, BillLineName, BillPillButton } from './billStyles';

const Section = styled.div`
  gap: 8px;
  ${colFlex()}
`;

const SectionHead = styled.div`
  min-height: 30px;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const SectionTitle = styled.div`
  font-size: 13px;
  font-weight: 700;
  color: ${Color.MUTED_GREY};
`;

const RemoveButton = styled.button`
  padding: 0;
  border: none;
  background: none;
  color: ${Color.MUTED_GREY};
  ${rowFlex({ align: 'center' })}
  ${expandButtonStyle}
`;

interface TableBillDiscountSectionProps {
  discounts: BillDiscount[];
  maxAmount: number;
  onAdd: (reason: string, amount: number) => void;
  onRemove: (id: number) => void;
}

function TableBillDiscountSection({ discounts, maxAmount, onAdd, onRemove }: TableBillDiscountSectionProps) {
  const [isAdding, setIsAdding] = useState(false);

  const handleSubmit = (reason: string, amount: number) => {
    onAdd(reason, amount);
    setIsAdding(false);
  };

  return (
    <Section>
      <SectionHead>
        <SectionTitle>할인</SectionTitle>
        {!isAdding && (
          <BillPillButton type="button" onClick={() => setIsAdding(true)}>
            + 할인 넣기
          </BillPillButton>
        )}
      </SectionHead>
      {isAdding && <TableBillDiscountForm maxAmount={maxAmount} onSubmit={handleSubmit} onCancel={() => setIsAdding(false)} />}
      {discounts.map((discount) => (
        <BillLine key={discount.id}>
          <BillLineName>{discount.reason}</BillLineName>
          <BillLineName>
            <BillAmount>{`−${formatCurrency(discount.amount)}`}</BillAmount>
            <RemoveButton type="button" aria-label={`${discount.reason} 할인 빼기`} onClick={() => onRemove(discount.id)}>
              <RiCloseLine size={16} />
            </RemoveButton>
          </BillLineName>
        </BillLine>
      ))}
    </Section>
  );
}

export default TableBillDiscountSection;
