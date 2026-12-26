import styled from '@emotion/styled';
import NewCommonButton from '@components/common/button/NewCommonButton';
import OnboardingActionHighlight from '@components/admin/order/table-manage/common/OnboardingActionHighlight';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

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
  gap: 8px;
  ${rowFlex({ align: 'center' })};
`;

interface EditorToolbarProps {
  changeCount: number;
  isSaving: boolean;
  highlightSave: boolean;
  onSave: () => void;
  onExit: () => void;
}

function EditorToolbar({ changeCount, isSaving, highlightSave, onSave, onExit }: EditorToolbarProps) {
  return (
    <Container>
      <TitleBlock>
        <Title>배치 편집</Title>
        <Caption>빈 칸에 끌어 놓으세요</Caption>
      </TitleBlock>
      <Actions>
        <NewCommonButton size="sm" color="blue_gray" disabled={isSaving} onClick={onExit}>
          나가기
        </NewCommonButton>
        <OnboardingActionHighlight active={highlightSave && !isSaving}>
          <NewCommonButton size="sm" color="kio_orange" isLoading={isSaving} disabled={changeCount === 0} onClick={onSave}>
            {changeCount > 0 ? `저장 (${changeCount})` : '저장'}
          </NewCommonButton>
        </OnboardingActionHighlight>
      </Actions>
    </Container>
  );
}

export default EditorToolbar;
