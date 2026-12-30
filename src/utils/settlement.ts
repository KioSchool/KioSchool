import type { Settlement, SettlementInput, SettlementItem, SettlementItemKind } from '@@types/festivalPass';

// 처음 여는 결산에 미리 놓아 두는 지출 이름
const INITIAL_EXPENSE_NAMES = ['재료비', '술, 음료', '테이블, 천막 대여'];

export const createSettlementItem = (kind: SettlementItemKind, name = ''): SettlementItem => ({ kind, name, unitPrice: 0, quantity: 1 });

export function toSettlementDraft({ version, items, reserveAmount, memberCount, memo }: Settlement): SettlementInput {
  const isNew = version === 0 && items.length === 0;
  return {
    items: isNew ? INITIAL_EXPENSE_NAMES.map((name) => createSettlementItem('EXPENSE', name)) : items,
    reserveAmount,
    memberCount,
    memo,
  };
}

export const getItemAmount = ({ unitPrice, quantity }: SettlementItem): number => unitPrice * quantity;

const sumItems = (items: SettlementItem[], kind: SettlementItemKind): number =>
  items.filter((item) => item.kind === kind).reduce((sum, item) => sum + getItemAmount(item), 0);

/** 저장을 기다리지 않고 바로 보여 주려고 서버와 같은 식으로 계산한다 */
export function getSettlementTotals(orderRevenue: number, { items, reserveAmount, memberCount }: SettlementInput): Settlement['totals'] {
  const income = orderRevenue + sumItems(items, 'INCOME');
  const expense = sumItems(items, 'EXPENSE');
  const remaining = income - expense;
  const shareable = remaining - reserveAmount;
  if (memberCount === 0 || shareable <= 0) return { income, expense, remaining, perMember: null, leftover: null };

  return { income, expense, remaining, perMember: Math.floor(shareable / memberCount), leftover: shareable % memberCount };
}
