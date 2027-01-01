import styled from '@emotion/styled';
import { FestivalPassColor } from '@resources/colors';
import type { ReportTable } from '@utils/settlementReport';

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 15px;

  th {
    padding: 8px 6px;
    border-bottom: 1px solid ${FestivalPassColor.LINE};
    color: ${FestivalPassColor.CAPTION};
    font-size: 13px;
    font-weight: 400;
    text-align: right;
    white-space: nowrap;
  }

  td {
    padding: 9px 6px;
    border-bottom: 1px solid ${FestivalPassColor.LINE};
    text-align: right;
  }

  th:first-of-type,
  td:first-of-type {
    padding-left: 0;
    font-weight: 700;
    text-align: left;
  }

  [data-column='text'] {
    padding-left: 32px;
    text-align: left;
  }

  th:last-of-type,
  td:last-of-type {
    padding-right: 0;
    font-weight: 700;
  }

  thead th:first-of-type,
  thead th:last-of-type {
    font-weight: 400;
  }

  tbody tr:last-of-type td {
    border-bottom: none;
  }

  tfoot td {
    border-top: 1px solid ${FestivalPassColor.CAPTION};
    border-bottom: none;
    font-weight: 700;
  }
`;

const Empty = styled.p`
  margin: 16px 0;
  color: ${FestivalPassColor.CAPTION};
  font-size: 15px;
`;

interface ReportTableViewProps {
  table: ReportTable;
  emptyMessage: string;
}

function ReportTableView({ table, emptyMessage }: ReportTableViewProps) {
  const { headers, rows, footer, textHeaders } = table;
  if (rows.length === 0) return <Empty>{emptyMessage}</Empty>;

  const getColumnType = (header: string) => (textHeaders?.includes(header) ? 'text' : 'number');

  return (
    <Table>
      <thead>
        <tr>
          {headers.map((header) => (
            <th key={header} data-column={getColumnType(header)}>
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {row.map((cell, index) => (
              <td key={headers[index]} data-column={getColumnType(headers[index])}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
      {footer && (
        <tfoot>
          <tr>
            {footer.map((cell, index) => (
              <td key={headers[index]} data-column={getColumnType(headers[index])}>
                {cell}
              </td>
            ))}
          </tr>
        </tfoot>
      )}
    </Table>
  );
}

export default ReportTableView;
