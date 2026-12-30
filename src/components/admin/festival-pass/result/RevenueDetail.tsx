import { useState } from 'react';
import styled from '@emotion/styled';
import SegmentTabs from '@components/admin/festival-pass/common/SegmentTabs';
import { FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import type { ReportTable } from '@utils/settlementReport';
import ReportTableView from './ReportTableView';

const Container = styled.div`
  padding-top: 24px;
  gap: 12px;
  border-top: 1px solid ${FestivalPassColor.LINE};
  ${colFlex()}
`;

const Header = styled.div`
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const Title = styled.h3`
  margin: 0;
  font-size: 16px;
`;

type DetailTab = 'menus' | 'days' | 'cancels';

const TABS: { value: DetailTab; label: string }[] = [
  { value: 'menus', label: '메뉴별 판매' },
  { value: 'days', label: '날짜별 매출' },
  { value: 'cancels', label: '취소한 주문' },
];

const EMPTY_MESSAGES: Record<DetailTab, string> = {
  menus: '판매한 메뉴가 없어요.',
  days: '받은 주문이 없어요.',
  cancels: '취소한 주문이 없어요.',
};

interface RevenueDetailProps {
  tables: Record<DetailTab, ReportTable>;
}

function RevenueDetail({ tables }: RevenueDetailProps) {
  const [tab, setTab] = useState<DetailTab>('menus');

  return (
    <Container>
      <Header>
        <Title>매출 자세히</Title>
        <SegmentTabs tabs={TABS} value={tab} onChange={setTab} ariaLabel="매출 자세히" />
      </Header>
      <ReportTableView table={tables[tab]} emptyMessage={EMPTY_MESSAGES[tab]} />
    </Container>
  );
}

export default RevenueDetail;
