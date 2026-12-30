import styled from '@emotion/styled';
import { RiCloseLine } from '@remixicon/react';
import type { SettlementItem } from '@@types/festivalPass';
import { SETTLEMENT_LIMIT } from '@constants/festivalPass';
import { FestivalPassColor } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import { formatCurrency } from '@utils/formatNumber';
import { getItemAmount } from '@utils/settlement';
import NumericInput from './NumericInput';
import SettlementInput from './SettlementInput';

const Container = styled.li`
  gap: 12px;
  display: grid;
  grid-template-columns: 200px 134px 84px minmax(0, 1fr) 24px;
  align-items: center;
`;

const Amount = styled.strong`
  overflow: hidden;
  font-size: 18px;
  text-align: right;
  text-overflow: ellipsis;
`;

const RemoveButton = styled.button`
  width: 24px;
  height: 24px;
  padding: 0;
  border: none;
  background: none;
  color: ${FestivalPassColor.CAPTION};
  cursor: pointer;
  ${rowFlex({ justify: 'center', align: 'center' })}

  &:hover:not(:disabled) {
    color: ${FestivalPassColor.TEXT};
  }

  &:disabled {
    cursor: default;
  }
`;

interface SettlementItemRowProps {
  item: SettlementItem;
  isDisabled: boolean;
  isAutoFocused: boolean;
  onChange: (item: SettlementItem) => void;
  onRemove: () => void;
}

function SettlementItemRow({ item, isDisabled, isAutoFocused, onChange, onRemove }: SettlementItemRowProps) {
  const itemLabel = item.name || '이름 없는 항목';

  return (
    <Container>
      <SettlementInput
        aria-label="항목"
        placeholder="항목"
        maxLength={SETTLEMENT_LIMIT.NAME_LENGTH}
        value={item.name}
        disabled={isDisabled}
        autoFocus={isAutoFocused}
        onChange={(event) => onChange({ ...item, name: event.target.value })}
      />
      <NumericInput
        ariaLabel={`${itemLabel} 가격`}
        value={item.unitPrice}
        max={SETTLEMENT_LIMIT.UNIT_PRICE}
        disabled={isDisabled}
        onChange={(unitPrice) => onChange({ ...item, unitPrice })}
      />
      <NumericInput
        ariaLabel={`${itemLabel} 개수`}
        value={item.quantity}
        max={SETTLEMENT_LIMIT.QUANTITY}
        disabled={isDisabled}
        onChange={(quantity) => onChange({ ...item, quantity })}
      />
      <Amount>{formatCurrency(getItemAmount(item))}</Amount>
      <RemoveButton type="button" aria-label={`${itemLabel} 지우기`} disabled={isDisabled} onClick={onRemove}>
        <RiCloseLine size={18} />
      </RemoveButton>
    </Container>
  );
}

export default SettlementItemRow;
