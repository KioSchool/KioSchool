import { ReactNode } from 'react';
import styled from '@emotion/styled';
import type { SettlementInput } from '@@types/festivalPass';
import SectionCard from '@components/admin/festival-pass/common/SectionCard';
import { rowFlex } from '@styles/flexStyles';
import SettlementSheet from './SettlementSheet';
import SettlementSummary from './SettlementSummary';

const Row = styled.div`
  gap: 36px;
  ${rowFlex({ align: 'flex-start' })}
`;

interface SettlementLayoutProps {
  orderRevenue: number;
  dayCount: number;
  draft: SettlementInput;
  notice: ReactNode;
  actions: ReactNode;
  children?: ReactNode;
  isExample?: boolean;
  onChange: (draft: SettlementInput) => void;
}

function SettlementLayout({ orderRevenue, dayCount, draft, notice, actions, children, isExample = false, onChange }: SettlementLayoutProps) {
  return (
    <SectionCard title="결산" description="지출만 적으면 결산이 끝나요" isLargeTitle isExample={isExample} rightAction={actions}>
      <Row>
        <SettlementSheet orderRevenue={orderRevenue} dayCount={dayCount} draft={draft} isDisabled={isExample} onChange={onChange} />
        <SettlementSummary orderRevenue={orderRevenue} draft={draft} isDisabled={isExample} notice={notice} onChange={onChange} />
      </Row>
      {children}
    </SectionCard>
  );
}

export default SettlementLayout;
