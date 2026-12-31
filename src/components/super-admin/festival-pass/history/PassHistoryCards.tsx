import styled from '@emotion/styled';
import type { PassAdminDialogState, PassHistoryRow } from '@@types/festivalPassAdmin';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { formatHandledAt, getHistoryNames, hasDeposit } from '@utils/festivalPassAdmin';
import { formatCurrency } from '@utils/formatNumber';
import PassHistoryActions from './PassHistoryActions';
import PassHistoryBadge from './PassHistoryBadge';

const List = styled.ul`
  margin: 0;
  padding: 0 16px;
  border: 1px solid ${Color.BORDER_GREY};
  border-radius: 14px;
  background: ${Color.WHITE};
  list-style: none;
`;

const Item = styled.li`
  padding: 14px 0;
  gap: 2px;
  color: ${Color.TEXT_SUBTLE};
  font-size: 13px;
  line-height: 1.5;
  ${colFlex()}

  & + & {
    border-top: 1px solid ${Color.BORDER_GREY};
  }
`;

const Line = styled.div`
  gap: 12px;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const WorkspaceName = styled.strong`
  margin-right: 6px;
  color: ${Color.TEXT_STRONG};
  font-size: 16px;
  overflow-wrap: anywhere;
`;

const Money = styled.span`
  color: ${Color.TEXT_STRONG};
  font-size: 15px;
`;

const Note = styled.span``;

const getMoneyLabel = (row: PassHistoryRow): string => {
  if (!hasDeposit(row)) return '입금을 찾지 못함';
  const { name } = getHistoryNames(row);
  return [name !== '-' && name, formatCurrency(row.amount)].filter(Boolean).join(' · ');
};

interface PassHistoryCardsProps {
  rows: PassHistoryRow[];
  onOpenDialog: (dialog: PassAdminDialogState) => void;
  onHandled: () => void;
}

function PassHistoryCards({ rows, onOpenDialog, onHandled }: PassHistoryCardsProps) {
  return (
    <List>
      {rows.map((row) => {
        const { note } = getHistoryNames(row);
        return (
          <Item key={`${row.requestId}-${row.passId}`}>
            <Line>
              <Note>
                <WorkspaceName>{row.workspace.name}</WorkspaceName>
                ID {row.workspace.id}
              </Note>
              <PassHistoryBadge status={row.status} />
            </Line>
            <Money>{getMoneyLabel(row)}</Money>
            {note && <Note>{note}</Note>}
            <Line>
              {formatHandledAt(row.handledAt)} · {row.handledBy}
              <PassHistoryActions row={row} onOpenDialog={onOpenDialog} onHandled={onHandled} />
            </Line>
          </Item>
        );
      })}
    </List>
  );
}

export default PassHistoryCards;
