import styled from '@emotion/styled';
import { RiArrowGoBackLine, RiEraserLine } from '@remixicon/react';
import { useDroppable } from '@dnd-kit/core';
import { Table } from '@@types/index';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import { TRAY_DROPPABLE_ID } from '@constants/layout';
import { TablePlacementMode } from '@utils/tablePlacement';
import UnplacedNumberList from './UnplacedNumberList';

const Container = styled.div<{ isOver: boolean }>`
  width: 100%;
  height: 60px;
  flex-shrink: 0;
  box-sizing: border-box;
  border: 1px solid ${({ isOver }) => (isOver ? Color.KIO_ORANGE : Color.BORDER_GREY)};
  border-radius: 16px;
  background-color: ${({ isOver }) => (isOver ? Color.KIO_ORANGE_FAINT : Color.WHITE)};
  padding: 0 12px;
  gap: 16px;
  transition: border-color 0.15s ease-in-out, background-color 0.15s ease-in-out;
  ${rowFlex({ align: 'center' })};
`;

const Title = styled.div`
  flex-shrink: 0;
  font-size: 12px;
  font-weight: 700;
  color: ${Color.MUTED_GREY};
`;

const TitleCount = styled.span`
  color: ${Color.GREY};
  font-variant-numeric: tabular-nums;
`;

const EmptyText = styled.div`
  flex: 1;
  min-width: 0;
  font-size: 13px;
  color: ${Color.GREY};
`;

const TextButton = styled.button`
  flex-shrink: 0;
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  font-family: inherit;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
  color: ${Color.MUTED_GREY};
  gap: 4px;
  ${rowFlex({ align: 'center' })};

  &:hover:not(:disabled) {
    color: ${Color.GREY};
  }

  &:disabled {
    color: ${Color.DISABLED_GREY};
    cursor: default;
  }
`;

const UndoIcon = styled(RiArrowGoBackLine)`
  width: 14px;
  height: 14px;
`;

const EraserIcon = styled(RiEraserLine)`
  width: 14px;
  height: 14px;
`;

interface UnplacedTableTrayProps {
  tables: Table[];
  mode: TablePlacementMode;
  nextTableId: number | undefined;
  canUndo: boolean;
  canReset: boolean;
  onSelectNext: (tableNumber: number) => void;
  onUndo: () => void;
  onResetAll: () => void;
}

function UnplacedTableTray({ tables, mode, nextTableId, canUndo, canReset, onSelectNext, onUndo, onResetAll }: UnplacedTableTrayProps) {
  const { setNodeRef, isOver } = useDroppable({ id: TRAY_DROPPABLE_ID });

  return (
    <Container ref={setNodeRef} isOver={isOver}>
      <Title>
        남은 번호 <TitleCount>{tables.length}</TitleCount>
      </Title>
      {tables.length === 0 ? (
        <EmptyText>모든 테이블이 배치되었습니다</EmptyText>
      ) : (
        <UnplacedNumberList tables={tables} mode={mode} nextTableId={nextTableId} onSelectNext={onSelectNext} />
      )}
      <TextButton type="button" disabled={!canUndo} onClick={onUndo}>
        <UndoIcon />
        되돌리기
      </TextButton>
      <TextButton type="button" disabled={!canReset} onClick={onResetAll}>
        <EraserIcon />
        전체 초기화
      </TextButton>
    </Container>
  );
}

export default UnplacedTableTray;
