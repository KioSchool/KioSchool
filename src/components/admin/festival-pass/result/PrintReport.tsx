import { createPortal } from 'react-dom';
import { css, Global } from '@emotion/react';
import styled from '@emotion/styled';
import { colFlex } from '@styles/flexStyles';
import type { ReportTable } from '@utils/settlementReport';
import ReportTableView from './ReportTableView';

const PRINT_ROOT_CLASS = 'settlement-print';

// 인쇄할 때는 화면 대신 보고서만 남긴다
const printStyles = css`
  @media print {
    body > *:not(.${PRINT_ROOT_CLASS}) {
      display: none !important;
    }

    @page {
      size: A4;
      margin: 16mm;
    }
  }
`;

const Container = styled.div`
  display: none;

  @media print {
    gap: 28px;
    color: #000;
    word-break: keep-all;
    ${colFlex()}
  }
`;

const Title = styled.h1`
  margin: 0;
  font-size: 24px;
`;

const Subtitle = styled.p`
  margin: 4px 0 0;
  font-size: 13px;
`;

const Section = styled.section`
  break-inside: avoid;
`;

const SectionTitle = styled.h2`
  margin: 0 0 8px;
  font-size: 16px;
`;

const Memo = styled.p`
  margin: 0;
  font-size: 14px;
  white-space: pre-wrap;
`;

interface PrintReportProps {
  title: string;
  subtitle: string;
  tables: ReportTable[];
  memo: string | null;
}

function PrintReport({ title, subtitle, tables, memo }: PrintReportProps) {
  return createPortal(
    <Container className={PRINT_ROOT_CLASS}>
      <Global styles={printStyles} />
      <header>
        <Title>{title}</Title>
        <Subtitle>{subtitle}</Subtitle>
      </header>
      {tables.map((table) => (
        <Section key={table.title}>
          <SectionTitle>{table.title}</SectionTitle>
          <ReportTableView table={table} emptyMessage="기록이 없어요." />
        </Section>
      ))}
      {memo && (
        <Section>
          <SectionTitle>메모</SectionTitle>
          <Memo>{memo}</Memo>
        </Section>
      )}
    </Container>,
    document.body,
  );
}

export default PrintReport;
