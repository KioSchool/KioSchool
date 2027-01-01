import { useState } from 'react';
import styled from '@emotion/styled';
import { FESTIVAL_PASS_FEATURE } from '@constants/analytics';
import type { SettlementInput as SettlementDraft, SettlementItem, SettlementItemKind } from '@@types/festivalPass';
import { SETTLEMENT_LIMIT, SETTLEMENT_QUICK_EXPENSES } from '@constants/festivalPass';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { formatCurrency } from '@utils/formatNumber';
import { createSettlementItem, getSettlementTotals } from '@utils/settlement';
import SettlementItemRow from './SettlementItemRow';

const Container = styled.div`
  flex-shrink: 0;
  width: 642px;
  gap: 12px;
  ${colFlex()}
`;

const SectionTitle = styled.h3<{ hasTopGap?: boolean }>`
  margin: ${({ hasTopGap }) => (hasTopGap ? 16 : 0)}px 0 0;
  font-size: 16px;
`;

const RevenueRow = styled.div`
  height: 56px;
  padding: 0 50px 0 14px;
  border-radius: 10px;
  background: ${FestivalPassColor.SURFACE};
  font-size: 15px;
  display: grid;
  grid-template-columns: 198px 1fr auto;
  align-items: center;
`;

const RevenueDays = styled.span`
  color: ${FestivalPassColor.SUB_TEXT};
`;

const Amount = styled.strong`
  font-size: 18px;
`;

const ColumnHeader = styled.div`
  gap: 12px;
  color: ${FestivalPassColor.CAPTION};
  font-size: 13px;
  display: grid;
  grid-template-columns: 200px 134px 84px minmax(0, 1fr) 24px;
`;

const AmountHeader = styled.span`
  text-align: right;
`;

const Items = styled.ul`
  margin: 0;
  padding: 0;
  gap: 10px;
  list-style: none;
  ${colFlex()}
`;

const AddRow = styled.div`
  min-height: 30px;
  gap: 20px;
  ${rowFlex({ align: 'center' })}
`;

const AddButton = styled.button`
  padding: 0;
  border: none;
  background: none;
  color: ${FestivalPassColor.ACCENT_TEXT};
  font-family: inherit;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;

  &:disabled {
    cursor: default;
  }
`;

const QuickButton = styled(AddButton)`
  color: ${FestivalPassColor.SUB_TEXT};
  font-size: 14px;
  font-weight: 400;

  &:hover:not(:disabled) {
    color: ${FestivalPassColor.TEXT};
    text-decoration: underline;
  }
`;

const TotalRow = styled.div`
  margin-top: 8px;
  padding: 20px 50px 8px 0;
  border-top: 1px solid ${FestivalPassColor.TEXT};
  font-size: 16px;
  font-weight: 700;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const Memo = styled.textarea`
  width: 100%;
  height: 66px;
  box-sizing: border-box;
  padding: 14px;
  border: 1px solid #d1d6db;
  border-radius: 10px;
  outline-color: ${Color.KIO_ORANGE};
  background: ${Color.WHITE};
  color: ${FestivalPassColor.TEXT};
  font-family: inherit;
  font-size: 15px;
  resize: none;
`;

interface SettlementSheetProps {
  orderRevenue: number;
  dayCount: number;
  draft: SettlementDraft;
  isDisabled: boolean;
  onChange: (draft: SettlementDraft) => void;
}

function SettlementSheet({ orderRevenue, dayCount, draft, isDisabled, onChange }: SettlementSheetProps) {
  const [addedIndex, setAddedIndex] = useState<number | null>(null);
  const { items, memo } = draft;
  const unusedQuickNames = SETTLEMENT_QUICK_EXPENSES.filter((quickName) => !items.some(({ name }) => name === quickName));

  const addItem = (kind: SettlementItemKind, name?: string) => {
    setAddedIndex(items.length);
    onChange({ ...draft, items: [...items, createSettlementItem(kind, name)] });
  };

  const changeItem = (index: number, nextItem: SettlementItem) => onChange({ ...draft, items: items.map((item, i) => (i === index ? nextItem : item)) });

  const removeItem = (index: number) => {
    setAddedIndex(null);
    onChange({ ...draft, items: items.filter((_, i) => i !== index) });
  };

  const renderItems = (kind: SettlementItemKind) => (
    <Items>
      {items.map(
        (item, index) =>
          item.kind === kind && (
            <SettlementItemRow
              key={index}
              item={item}
              isDisabled={isDisabled}
              isAutoFocused={index === addedIndex}
              onChange={(nextItem) => changeItem(index, nextItem)}
              onRemove={() => removeItem(index)}
            />
          ),
      )}
    </Items>
  );

  return (
    <Container data-pass-feature={FESTIVAL_PASS_FEATURE.SETTLEMENT}>
      <SectionTitle>수입</SectionTitle>
      <RevenueRow>
        키오스쿨 매출
        <RevenueDays>{dayCount === 1 ? '하루' : `${dayCount}일 모두`}</RevenueDays>
        <Amount>{formatCurrency(orderRevenue)}</Amount>
      </RevenueRow>
      {items.some(({ kind }) => kind === 'INCOME') && renderItems('INCOME')}
      <AddRow>
        <AddButton type="button" disabled={isDisabled} onClick={() => addItem('INCOME')}>
          + 수입 추가
        </AddButton>
      </AddRow>

      <SectionTitle hasTopGap>지출</SectionTitle>
      <ColumnHeader>
        <span>항목</span>
        <span>가격</span>
        <span>개수</span>
        <AmountHeader>금액</AmountHeader>
      </ColumnHeader>
      {renderItems('EXPENSE')}
      <AddRow>
        <AddButton type="button" disabled={isDisabled} onClick={() => addItem('EXPENSE')}>
          + 지출 추가
        </AddButton>
        {unusedQuickNames.map((name) => (
          <QuickButton key={name} type="button" disabled={isDisabled} onClick={() => addItem('EXPENSE', name)}>
            + {name}
          </QuickButton>
        ))}
      </AddRow>
      <TotalRow>
        지출 합계
        <Amount>{formatCurrency(getSettlementTotals(orderRevenue, draft).expense)}</Amount>
      </TotalRow>
      <Memo
        aria-label="메모"
        placeholder="메모"
        maxLength={SETTLEMENT_LIMIT.MEMO_LENGTH}
        value={memo}
        disabled={isDisabled}
        onChange={(event) => onChange({ ...draft, memo: event.target.value })}
      />
    </Container>
  );
}

export default SettlementSheet;
