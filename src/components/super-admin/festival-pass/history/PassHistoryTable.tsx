import styled from '@emotion/styled';
import type { PassAdminDialogState, PassHistoryRow } from '@@types/festivalPassAdmin';
import { Color } from '@resources/colors';
import { formatHandledAt, getHistoryNames, hasDeposit } from '@utils/festivalPassAdmin';
import { formatCurrency } from '@utils/formatNumber';
import PassHistoryActions from './PassHistoryActions';
import PassHistoryBadge from './PassHistoryBadge';

const Frame = styled.div`
  overflow-x: auto;
  border: 1px solid ${Color.BORDER_GREY};
  border-radius: 14px;
  background: ${Color.WHITE};
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  color: ${Color.TEXT_DEFAULT};
  font-size: 15px;
`;

const HeadCell = styled.th`
  padding: 12px 20px;
  background: #f7f8fa;
  font-size: 14px;
  font-weight: 400;
  text-align: left;
  white-space: nowrap;
`;

const Row = styled.tr`
  border-top: 1px solid ${Color.BORDER_GREY};
`;

const Cell = styled.td`
  padding: 12px 20px;
  vertical-align: middle;
`;

const Main = styled.div<{ isBold?: boolean }>`
  color: ${Color.TEXT_STRONG};
  font-weight: ${({ isBold }) => (isBold ? 700 : 400)};
  line-height: 1.5;
  overflow-wrap: anywhere;
`;

const Sub = styled.div`
  color: ${Color.TEXT_SUBTLE};
  font-size: 13px;
  line-height: 1.5;
`;

const HEADERS = ['처리한 시각', '운영진', '통장에 찍힌 이름', '금액', '상태', '처리한 팀원', ''];

interface PassHistoryTableProps {
  rows: PassHistoryRow[];
  onOpenDialog: (dialog: PassAdminDialogState) => void;
  onHandled: () => void;
}

function PassHistoryTable({ rows, onOpenDialog, onHandled }: PassHistoryTableProps) {
  return (
    <Frame>
      <Table>
        <thead>
          <tr>
            {HEADERS.map((header) => (
              <HeadCell key={header} scope="col" aria-label={header || '처리'}>
                {header}
              </HeadCell>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const { name, note } = getHistoryNames(row);
            return (
              <Row key={`${row.requestId}-${row.passId}`}>
                <Cell>{formatHandledAt(row.handledAt)}</Cell>
                <Cell>
                  <Main isBold>{row.ownerName}</Main>
                  <Sub>
                    {row.workspace.name} · ID {row.workspace.id}
                  </Sub>
                </Cell>
                <Cell>
                  <Main>{name}</Main>
                  {note && <Sub>{note}</Sub>}
                </Cell>
                <Cell>{hasDeposit(row) ? formatCurrency(row.amount) : '-'}</Cell>
                <Cell>
                  <PassHistoryBadge status={row.status} />
                </Cell>
                <Cell>{row.handledBy}</Cell>
                <Cell>
                  <PassHistoryActions row={row} onOpenDialog={onOpenDialog} onHandled={onHandled} />
                </Cell>
              </Row>
            );
          })}
        </tbody>
      </Table>
    </Frame>
  );
}

export default PassHistoryTable;
