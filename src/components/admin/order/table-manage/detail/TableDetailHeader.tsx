import styled from '@emotion/styled';
import { RiQrCodeLine } from '@remixicon/react';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import useModal from '@hooks/useModal';
import StatusBadge from '@components/admin/order/table-manage/common/StatusBadge';
import TableQrModal from '@components/admin/order/table-manage/qrcode/TableQrModal';
import OnboardingActionHighlight from '@components/admin/order/table-manage/common/OnboardingActionHighlight';
import { TableStatus } from '@utils/tableStatus';
import { Table } from '@@types/index';

const Container = styled.div`
  width: 100%;
  gap: 8px;
  ${colFlex()};
`;

const TopRow = styled.div`
  width: 100%;
  ${rowFlex({ justify: 'space-between', align: 'center' })};
`;

const TableName = styled.div`
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: ${Color.GREY};
`;

const QR_BUTTON_RADIUS_PX = 20;

const QrButton = styled.button<{ isActive: boolean }>`
  height: 28px;
  box-sizing: border-box;
  padding: 0 10px;
  border-radius: ${QR_BUTTON_RADIUS_PX}px;
  background-color: ${Color.WHITE};
  border: 1px solid ${({ isActive }) => (isActive ? Color.KIO_ORANGE : Color.HEAVY_GREY)};
  color: ${({ isActive }) => (isActive ? Color.KIO_ORANGE : Color.GREY)};
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  gap: 4px;
  transition: background-color 0.15s ease-in-out;
  ${rowFlex({ justify: 'center', align: 'center' })};

  &:hover {
    background-color: ${Color.LIGHT_GREY};
  }
`;

interface TableDetailHeaderProps {
  table: Table;
  status: TableStatus;
  workspaceId: string | undefined;
  workspaceName: string;
  highlightQr?: boolean;
}

function TableDetailHeader({ table, status, workspaceId, workspaceName, highlightQr = false }: TableDetailHeaderProps) {
  const { isModalOpen, openModal, closeModal } = useModal();
  const isActive = Boolean(table.orderSession);

  return (
    <Container>
      <TopRow>
        <TableName>{table.tableNumber}번 테이블</TableName>
        <OnboardingActionHighlight active={highlightQr} borderRadius={QR_BUTTON_RADIUS_PX}>
          <QrButton type="button" isActive={isActive} onClick={openModal}>
            <RiQrCodeLine size={14} />
            QR
          </QrButton>
        </OnboardingActionHighlight>
      </TopRow>
      <StatusBadge status={status} />
      {isModalOpen && (
        <TableQrModal workspaceId={workspaceId} workspaceName={workspaceName} table={table} showPracticeGuide={highlightQr} onClose={closeModal} />
      )}
    </Container>
  );
}

export default TableDetailHeader;
