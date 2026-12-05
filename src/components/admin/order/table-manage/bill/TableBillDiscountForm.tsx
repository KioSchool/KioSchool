import { useState } from 'react';
import styled from '@emotion/styled';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { formatCurrency, NON_DIGIT_REGEX } from '@utils/formatNumber';
import { BillPillButton } from './billStyles';

const DEFAULT_DISCOUNT_REASON = '할인';

const Container = styled.div`
  gap: 6px;
  ${colFlex()}
`;

const InputRow = styled.div`
  gap: 6px;
  ${rowFlex({ align: 'center' })}
`;

const Input = styled.input`
  height: 30px;
  min-width: 0;
  box-sizing: border-box;
  padding: 0 10px;
  border: 1px solid ${Color.BORDER_GREY};
  border-radius: 8px;
  font-family: inherit;
  font-size: 13px;
  color: ${Color.TEXT_DEFAULT};
  outline: none;

  &:focus {
    border-color: ${Color.KIO_ORANGE};
  }

  &::placeholder {
    color: ${Color.TEXT_HINT};
  }
`;

const ReasonInput = styled(Input)`
  flex: 1;
`;

const AmountInput = styled(Input)`
  width: 110px;
  text-align: right;
  font-variant-numeric: tabular-nums;
`;

const ErrorText = styled.div`
  font-size: 12px;
  color: ${Color.RED};
`;

interface TableBillDiscountFormProps {
  maxAmount: number;
  onSubmit: (reason: string, amount: number) => void;
  onCancel: () => void;
}

function TableBillDiscountForm({ maxAmount, onSubmit, onCancel }: TableBillDiscountFormProps) {
  const [reason, setReason] = useState('');
  const [amountText, setAmountText] = useState('');
  const amount = Number(amountText);
  const isOverMax = amount > maxAmount;
  const canSubmit = amount > 0 && !isOverMax;

  const handleSubmit = () => {
    if (!canSubmit) return;
    onSubmit(reason.trim() || DEFAULT_DISCOUNT_REASON, amount);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter' || event.nativeEvent.isComposing) return;
    handleSubmit();
  };

  return (
    <Container>
      <InputRow>
        <ReasonInput
          autoFocus
          value={reason}
          placeholder="이유 (예: 서비스 메뉴, 쿠폰)"
          aria-label="할인 이유"
          onChange={(event) => setReason(event.target.value)}
          onKeyDown={handleKeyDown}
        />
        <AmountInput
          value={amountText}
          inputMode="numeric"
          placeholder="금액(원)"
          aria-label="할인 금액"
          onChange={(event) => setAmountText(event.target.value.replace(NON_DIGIT_REGEX, ''))}
          onKeyDown={handleKeyDown}
        />
        <BillPillButton type="button" onClick={onCancel}>
          취소
        </BillPillButton>
        <BillPillButton type="button" primary disabled={!canSubmit} onClick={handleSubmit}>
          넣기
        </BillPillButton>
      </InputRow>
      {isOverMax && <ErrorText>{`${formatCurrency(maxAmount)}까지 뺄 수 있어요`}</ErrorText>}
    </Container>
  );
}

export default TableBillDiscountForm;
