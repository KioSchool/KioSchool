import { ReactNode } from 'react';
import styled from '@emotion/styled';
import { FESTIVAL_PASS_FEATURE } from '@constants/analytics';
import type { SettlementInput } from '@@types/festivalPass';
import { FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { toPercent } from '@utils/festivalPass';
import { formatCurrency } from '@utils/formatNumber';
import { getSettlementTotals } from '@utils/settlement';

const Container = styled.aside`
  flex: 1;
  min-width: 0;
  gap: 16px;
  ${colFlex()}
`;

const Box = styled.div`
  padding: 24px;
  gap: 10px;
  border-radius: 12px;
  background: ${FestivalPassColor.TINT};
  ${colFlex()}
`;

const Row = styled.div`
  min-height: 24px;
  color: ${FestivalPassColor.SUB_TEXT};
  font-size: 15px;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const Value = styled.strong`
  color: ${FestivalPassColor.TEXT};
`;

const Divider = styled.hr`
  width: 100%;
  margin: 6px 0;
  border: none;
  border-top: 1px solid #ffd9bd;
`;

const Label = styled.strong`
  font-size: 16px;
`;

const Profit = styled.strong`
  color: ${FestivalPassColor.ACCENT_TEXT};
  font-size: 42px;
  line-height: 1.25;
  overflow-wrap: anywhere;
`;

const Caption = styled.span`
  color: ${FestivalPassColor.SUB_TEXT};
  font-size: 14px;
`;

const Notice = styled.div`
  color: ${FestivalPassColor.CAPTION};
  font-size: 13px;
  line-height: 1.6;
  white-space: pre-line;
`;

function getProfitCaption(income: number, expense: number): string | null {
  if (expense === 0) return '지출을 적으면 순수익을 알 수 있어요';
  if (expense > income) return '지출이 수입보다 많아요';
  return income > 0 ? `수입의 ${toPercent((income - expense) / income)}%` : null;
}

interface SettlementSummaryProps {
  orderRevenue: number;
  draft: SettlementInput;
  notice: ReactNode;
}

function SettlementSummary({ orderRevenue, draft, notice }: SettlementSummaryProps) {
  const { income, expense, remaining } = getSettlementTotals(orderRevenue, draft);

  return (
    <Container data-pass-feature={FESTIVAL_PASS_FEATURE.SETTLEMENT}>
      <Box>
        <Row>
          수입 <Value>{formatCurrency(income)}</Value>
        </Row>
        <Row>
          지출 <Value>{expense > 0 ? `− ${formatCurrency(expense)}` : formatCurrency(0)}</Value>
        </Row>
        <Divider />
        <Label>순수익</Label>
        <Profit>{formatCurrency(remaining)}</Profit>
        <Caption>{getProfitCaption(income, expense)}</Caption>
      </Box>
      <Notice role="status">{notice}</Notice>
    </Container>
  );
}

export default SettlementSummary;
