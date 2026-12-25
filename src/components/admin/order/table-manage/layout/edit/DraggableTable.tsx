import { ReactNode } from 'react';
import styled from '@emotion/styled';
import { useDraggable } from '@dnd-kit/core';
import { Table } from '@@types/index';
import { getTableDragId } from '@utils/tableDragId';

const DRAGGING_OPACITY = 0.4;

const Wrapper = styled.div<{ isDragging: boolean }>`
  width: 100%;
  height: 100%;
  opacity: ${({ isDragging }) => (isDragging ? DRAGGING_OPACITY : 1)};
  cursor: grab;
  /* touch-action: none이면 카드 위에서 캔버스 스크롤이 막힌다 — 홀드 중 텍스트 선택만 막는다 */
  touch-action: manipulation;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;

  &:active {
    cursor: grabbing;
  }
`;

interface DraggableTableProps {
  table: Table;
  children: ReactNode;
}

function DraggableTable({ table, children }: DraggableTableProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({ id: getTableDragId(table.id) });

  return (
    <Wrapper ref={setNodeRef} isDragging={isDragging} aria-label={`${table.tableNumber}번 테이블 이동`} {...attributes} {...listeners}>
      {children}
    </Wrapper>
  );
}

export default DraggableTable;
