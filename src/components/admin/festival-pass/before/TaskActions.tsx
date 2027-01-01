import styled from '@emotion/styled';
import type { FestivalPassFeature } from '@constants/analytics';
import PassButton from '@components/admin/festival-pass/common/PassButton';
import { FestivalPassColor } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

const Container = styled.div`
  gap: 16px;
  ${rowFlex({ align: 'center' })}
`;

const DismissButton = styled.button`
  padding: 8px 0;
  border: none;
  background: none;
  color: ${FestivalPassColor.CAPTION};
  font-family: inherit;
  font-size: 14px;
  cursor: pointer;

  &:hover {
    color: ${FestivalPassColor.TEXT};
    text-decoration: underline;
  }
`;

interface TaskActionsProps {
  feature: FestivalPassFeature;
  label: string;
  dismissLabel: string;
  isPrimary?: boolean;
  onAction: () => void;
  onDismiss: () => void;
}

function TaskActions({ feature, label, dismissLabel, isPrimary = false, onAction, onDismiss }: TaskActionsProps) {
  return (
    <Container>
      <PassButton data-pass-feature={feature} width={136} height={44} font={15} variant={isPrimary ? 'primary' : 'outline'} onClick={onAction}>
        {label}
      </PassButton>
      <DismissButton type="button" onClick={onDismiss}>
        {dismissLabel}
      </DismissButton>
    </Container>
  );
}

export default TaskActions;
