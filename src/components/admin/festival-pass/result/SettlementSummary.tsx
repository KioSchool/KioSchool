import { ReactNode } from 'react';
import styled from '@emotion/styled';
import { FESTIVAL_PASS_FEATURE } from '@constants/analytics';
import type { SettlementInput } from '@@types/festivalPass';
import { FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { toPercent } from '@utils/festivalPass';
import { formatCurrency } from '@utils/formatNumber';
import { getSettlementTotals } from '@utils/settlement';
import MemberStepper from './MemberStepper';

const Container = styled.aside`
  flex: 1;
  min-width: 0;
  gap: 16px;
  ${colFlex()}
`;

const Box = styled.div<{ isAccent?: boolean }>`
  padding: 24px;
  gap: 10px;
  border-radius: 12px;
  background: ${({ isAccent }) => (isAccent ? FestivalPassColor.TINT : FestivalPassColor.SURFACE)};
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

const Divider = styled.hr<{ isAccent?: boolean }>`
  width: 100%;
  margin: 6px 0;
  border: none;
  border-top: 1px solid ${({ isAccent }) => (isAccent ? '#ffd9bd' : FestivalPassColor.LINE)};
`;

const Label = styled.strong`
  font-size: 16px;
`;

const Remaining = styled.strong`
  color: ${FestivalPassColor.ACCENT_TEXT};
  font-size: 42px;
  line-height: 1.25;
  overflow-wrap: anywhere;
`;

const Share = styled.strong`
  color: ${FestivalPassColor.ACCENT_TEXT};
  font-size: 24px;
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

function getRemainingCaption(income: number, remaining: number): string | null {
  if (remaining < 0) return '지출이 수입보다 많아요';
  return income > 0 ? `수입의 ${toPercent(remaining / income)}%` : null;
}

interface SettlementSummaryProps {
  orderRevenue: number;
  draft: SettlementInput;
  isDisabled: boolean;
  notice: ReactNode;
  onChange: (draft: SettlementInput) => void;
}

function SettlementSummary({ orderRevenue, draft, isDisabled, notice, onChange }: SettlementSummaryProps) {
  const { income, expense, remaining, perMember, leftover } = getSettlementTotals(orderRevenue, draft);

  return (
    <Container data-pass-feature={FESTIVAL_PASS_FEATURE.SETTLEMENT}>
      <Box isAccent>
        <Row>
          수입 <Value>{formatCurrency(income)}</Value>
        </Row>
        <Row>
          지출 <Value>{expense > 0 ? `− ${formatCurrency(expense)}` : formatCurrency(0)}</Value>
        </Row>
        <Divider isAccent />
        <Label>남은 돈</Label>
        <Remaining>{formatCurrency(remaining)}</Remaining>
        <Caption>{getRemainingCaption(income, remaining)}</Caption>
      </Box>
      <Box>
        <Label>남은 돈을 똑같이 나누면</Label>
        <Row>
          나눌 사람
          <MemberStepper value={draft.memberCount} isDisabled={isDisabled} onChange={(memberCount) => onChange({ ...draft, memberCount })} />
        </Row>
        <Divider />
        <Row>
          <Label>한 명에</Label>
          <Share>{perMember === null ? '-' : formatCurrency(perMember)}</Share>
        </Row>
        {leftover !== null && leftover > 0 && <Caption>나누고 {formatCurrency(leftover)}이 남아요</Caption>}
      </Box>
      <Notice role="status">{notice}</Notice>
    </Container>
  );
}

export default SettlementSummary;
