import styled from '@emotion/styled';
import NewCommonButton from '@components/common/button/NewCommonButton';
import OnboardingActionHighlight from '@components/admin/order/table-manage/common/OnboardingActionHighlight';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

// 편집 전 윗줄(보기 전환 버튼)과 높이가 같아야 편집에 들어갈 때 표가 위로 밀리지 않는다
const ROW_HEIGHT_PX = 44;

const Container = styled.div`
  width: 100%;
  min-height: ${ROW_HEIGHT_PX}px;
  padding-top: 12px;
  padding-bottom: 24px;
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

const Buttons = styled.div`
  gap: 8px;
  ${rowFlex({ align: 'center' })};
`;

function getCaption(hasUnplacedTable: boolean) {
  if (!hasUnplacedTable) return '테이블을 끌어서 자리를 옮겨요';
  return '빈 칸을 누르거나 그으면 번호 순서대로 놓이고, 놓은 테이블은 끌어서 옮겨요';
}

interface EditorToolbarProps {
  hasUnplacedTable: boolean;
  changeCount: number;
  isSaving: boolean;
  highlightSave: boolean;
  onSave: () => void;
  onExit: () => void;
}

function EditorToolbar({ hasUnplacedTable, changeCount, isSaving, highlightSave, onSave, onExit }: EditorToolbarProps) {
  return (
    <Container>
      <TitleBlock>
        <Title>배치 편집</Title>
        <Caption>{getCaption(hasUnplacedTable)}</Caption>
      </TitleBlock>
      <Buttons>
        <NewCommonButton size="sm" color="blue_gray" disabled={isSaving} onClick={onExit}>
          나가기
        </NewCommonButton>
        <OnboardingActionHighlight active={highlightSave && !isSaving}>
          <NewCommonButton size="sm" color="kio_orange" isLoading={isSaving} disabled={changeCount === 0} onClick={onSave}>
            {changeCount > 0 ? `저장 (${changeCount})` : '저장'}
          </NewCommonButton>
        </OnboardingActionHighlight>
      </Buttons>
    </Container>
  );
}

export default EditorToolbar;
