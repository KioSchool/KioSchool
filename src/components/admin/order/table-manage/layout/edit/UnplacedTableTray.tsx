import styled from '@emotion/styled';
import { RiEraserLine } from '@remixicon/react';
import { useDroppable } from '@dnd-kit/core';
import { Table } from '@@types/index';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { TABLE_GRID_CELL_PX, TRAY_DROPPABLE_ID } from '@constants/layout';
import OnboardingActionHighlight from '@components/admin/order/table-manage/common/OnboardingActionHighlight';
import DraggableTableCard from './DraggableTableCard';

const TRAY_PADDING_PX = 12;
const CARD_RADIUS_PX = 12;

const Container = styled.div<{ isOver: boolean }>`
  width: 100%;
  flex-shrink: 0;
  box-sizing: border-box;
  border: 1px solid ${({ isOver }) => (isOver ? Color.KIO_ORANGE : Color.BORDER_GREY)};
  border-radius: 16px;
  background-color: ${({ isOver }) => (isOver ? Color.KIO_ORANGE_FAINT : Color.WHITE)};
  padding: ${TRAY_PADDING_PX}px;
  gap: 10px;
  transition: border-color 0.15s ease-in-out, background-color 0.15s ease-in-out;
  ${colFlex()};
`;

const HeaderRow = styled.div`
  width: 100%;
  ${rowFlex({ justify: 'space-between', align: 'center' })};
`;

const Title = styled.div`
  font-size: 12px;
  font-weight: 600;
  color: ${Color.MUTED_GREY};
`;

const ResetTextButton = styled.button`
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  color: ${Color.MUTED_GREY};
  gap: 4px;
  ${rowFlex({ align: 'center' })};

  &:hover {
    color: ${Color.GREY};
  }
`;

const EraserIcon = styled(RiEraserLine)`
  width: 14px;
  height: 14px;
`;

const TitleCount = styled.span`
  color: ${Color.GREY};
  font-weight: 800;
  font-variant-numeric: tabular-nums;
`;

const TRAY_MAX_ROWS = 2;
const TRAY_LIST_GAP_PX = 8;

// 마지막 카드를 배치해도 트레이 높이가 줄지 않아야 캔버스가 튀지 않고 드롭 영역도 유지된다
const ListArea = styled.div`
  width: 100%;
  min-height: ${TABLE_GRID_CELL_PX}px;
  ${colFlex({ justify: 'center' })};
`;

// 스크롤 영역은 카드 밖으로 퍼지는 온보딩 펄스 링을 자른다 — 트레이 안쪽 여백만큼 넓혀 링이 보이게 한다
const CardList = styled.div`
  margin: -${TRAY_PADDING_PX}px;
  padding: ${TRAY_PADDING_PX}px;
  gap: ${TRAY_LIST_GAP_PX}px;
  flex-wrap: wrap;
  max-height: ${TRAY_MAX_ROWS * TABLE_GRID_CELL_PX + (TRAY_MAX_ROWS - 1) * TRAY_LIST_GAP_PX}px;
  overflow-y: auto;
  ${rowFlex()};
`;

const CardSlot = styled.div`
  width: ${TABLE_GRID_CELL_PX}px;
  height: ${TABLE_GRID_CELL_PX}px;
`;

const CardHighlight = styled(OnboardingActionHighlight)`
  width: 100%;
  height: 100%;
`;

const EmptyText = styled.div`
  font-size: 13px;
  color: ${Color.GREY};
`;

interface UnplacedTableTrayProps {
  tables: Table[];
  highlightTableId: number | undefined;
  onResetAll: () => void;
}

function UnplacedTableTray({ tables, highlightTableId, onResetAll }: UnplacedTableTrayProps) {
  const { setNodeRef, isOver } = useDroppable({ id: TRAY_DROPPABLE_ID });

  return (
    <Container ref={setNodeRef} isOver={isOver}>
      <HeaderRow>
        <Title>
          미배치 <TitleCount>{tables.length}</TitleCount>
        </Title>
        <ResetTextButton type="button" onClick={onResetAll}>
          <EraserIcon />
          전체 초기화
        </ResetTextButton>
      </HeaderRow>
      <ListArea>
        {tables.length === 0 ? (
          <EmptyText>모든 테이블이 배치되었습니다</EmptyText>
        ) : (
          <CardList>
            {tables.map((table) => (
              <CardSlot key={table.id}>
                <CardHighlight active={table.id === highlightTableId} borderRadius={CARD_RADIUS_PX}>
                  <DraggableTableCard table={table} />
                </CardHighlight>
              </CardSlot>
            ))}
          </CardList>
        )}
      </ListArea>
    </Container>
  );
}

export default UnplacedTableTray;
