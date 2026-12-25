import styled from '@emotion/styled';
import NewCommonButton from '@components/common/button/NewCommonButton';
import OnboardingActionHighlight from '@components/admin/order/table-manage/common/OnboardingActionHighlight';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { TABLE_PLACEMENT_MODE, TablePlacementMode } from '@utils/tablePlacement';
import PlacementModeToggle from './PlacementModeToggle';

const Container = styled.div`
  width: 100%;
  padding-bottom: 12px;
  gap: 8px;
  ${rowFlex({ justify: 'space-between', align: 'center' })};
`;

const TitleBlock = styled.div`
  gap: 3px;
  ${colFlex()};
`;

const Title = styled.div`
  font-size: 16px;
  font-weight: 700;
  color: ${Color.GREY};
`;

const Caption = styled.div`
  font-size: 12px;
  color: ${Color.MUTED_GREY};
`;

const Actions = styled.div`
  gap: 16px;
  ${rowFlex({ align: 'center' })};
`;

const Buttons = styled.div`
  gap: 8px;
  ${rowFlex({ align: 'center' })};
`;

function getCaption(mode: TablePlacementMode, hasUnplacedTable: boolean) {
  if (mode === TABLE_PLACEMENT_MODE.DRAG) return '끌어서 빈 칸에 놓거나 옮기세요';
  if (!hasUnplacedTable) return '옮기려면 끌어서 놓기로 바꾸세요';
  return '빈 칸을 누르거나 그으면 번호 순서대로 놓여요';
}

interface EditorToolbarProps {
  mode: TablePlacementMode;
  hasUnplacedTable: boolean;
  changeCount: number;
  isSaving: boolean;
  highlightSave: boolean;
  onChangeMode: (mode: TablePlacementMode) => void;
  onSave: () => void;
  onExit: () => void;
}

function EditorToolbar({ mode, hasUnplacedTable, changeCount, isSaving, highlightSave, onChangeMode, onSave, onExit }: EditorToolbarProps) {
  return (
    <Container>
      <TitleBlock>
        <Title>배치 편집</Title>
        <Caption>{getCaption(mode, hasUnplacedTable)}</Caption>
      </TitleBlock>
      <Actions>
        <PlacementModeToggle mode={mode} onChange={onChangeMode} />
        <Buttons>
          <NewCommonButton size="sm" color="blue_gray" disabled={isSaving} onClick={onExit}>
            나가기
          </NewCommonButton>
          <OnboardingActionHighlight active={highlightSave && !isSaving}>
            <NewCommonButton size="sm" color="kio_orange" disabled={changeCount === 0 || isSaving} onClick={onSave}>
              {changeCount > 0 ? `저장 (${changeCount})` : '저장'}
            </NewCommonButton>
          </OnboardingActionHighlight>
        </Buttons>
      </Actions>
    </Container>
  );
}

export default EditorToolbar;
