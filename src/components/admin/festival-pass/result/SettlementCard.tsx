import { useState } from 'react';
import styled from '@emotion/styled';
import type { Festival, MenuSales, Settlement } from '@@types/festivalPass';
import type { Order } from '@@types/index';
import useSettlementDraft from '@hooks/admin/useSettlementDraft';
import useCopyText from '@hooks/common/useCopyText';
import { exportToCsv } from '@utils/csv';
import { formatDateRangeLabel, formatLongDate } from '@utils/festivalPassTime';
import { buildCancelTable, buildDayTable, buildMenuTable, buildSettlementTable, getDayRecords, toReportRows, toReportText } from '@utils/settlementReport';
import PrintReport from './PrintReport';
import { DEFAULT_REPORT_SECTIONS, ReportSection } from './reportSections';
import RevenueDetail from './RevenueDetail';
import SettlementActions from './SettlementActions';
import SettlementLayout from './SettlementLayout';

const RetryButton = styled.button`
  padding: 0;
  border: none;
  background: none;
  color: inherit;
  font: inherit;
  text-decoration: underline;
  cursor: pointer;
`;

interface SettlementCardProps {
  workspaceId: number;
  workspaceName: string;
  festival: Festival;
  settlement: Settlement;
  menuSales: MenuSales;
  cancelledOrders: Order[];
  expiresOn: string | null;
  onConflict: () => void;
}

function SettlementCard({ workspaceId, workspaceName, festival, settlement, menuSales, cancelledOrders, expiresOn, onConflict }: SettlementCardProps) {
  const { draft, changeDraft, saveStatus, retrySave } = useSettlementDraft(settlement, workspaceId, onConflict);
  const { copyText } = useCopyText();
  const [sections, setSections] = useState<ReportSection[]>(DEFAULT_REPORT_SECTIONS);

  const { orderRevenue } = settlement;
  const detailTables = {
    menus: buildMenuTable(menuSales, festival.days),
    days: buildDayTable(getDayRecords(menuSales, festival.days)),
    cancels: buildCancelTable(cancelledOrders),
  };
  const sectionTables = [
    { section: 'settlement', table: buildSettlementTable(orderRevenue, draft) },
    { section: 'menus', table: detailTables.menus },
    { section: 'days', table: detailTables.days },
    { section: 'cancels', table: detailTables.cancels },
  ] as const;
  const reportTables = sectionTables.filter(({ section }) => sections.includes(section)).map(({ table }) => table);
  const memo = sections.includes('memo') && draft.memo.trim() ? draft.memo.trim() : null;
  const reportTitle = `${workspaceName} 결산`;

  const handleCopy = () => {
    const memoText = memo ? `\n\n메모\n${memo}` : '';
    copyText(`${toReportText(reportTables)}${memoText}`, '결산 표를 복사했어요. 엑셀이나 노션에 붙여 넣어 보세요.');
  };

  const handleDownload = () => {
    const memoRows = memo ? [[], ['메모'], [memo]] : [];
    exportToCsv(`${reportTitle}_${festival.startDate}.csv`, [reportTitle], [...toReportRows(reportTables), ...memoRows]);
  };

  const autoSaveNotice = saveStatus === 'saving' ? '저장하고 있어요.' : '적은 내용은 자동으로 저장돼요.';
  const expiryNotice = expiresOn ? `\n${formatLongDate(expiresOn)}이 지나도 계속 볼 수 있어요.` : '';
  const notice =
    saveStatus === 'failed' ? (
      <span>
        저장하지 못했어요.{' '}
        <RetryButton type="button" onClick={retrySave}>
          다시 저장하기
        </RetryButton>
      </span>
    ) : (
      `${autoSaveNotice}${expiryNotice}`
    );

  return (
    <SettlementLayout
      orderRevenue={orderRevenue}
      dayCount={festival.days.length}
      draft={draft}
      notice={notice}
      onChange={changeDraft}
      actions={
        <SettlementActions
          sections={sections}
          isDisabled={false}
          onSectionsChange={setSections}
          onCopy={handleCopy}
          onDownload={handleDownload}
          onPrint={() => window.print()}
        />
      }
    >
      <RevenueDetail tables={detailTables} />
      <PrintReport title={reportTitle} subtitle={formatDateRangeLabel(festival.startDate, festival.endDate)} tables={reportTables} memo={memo} />
    </SettlementLayout>
  );
}

export default SettlementCard;
