import styled from '@emotion/styled';
import { FestivalPassColor } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import CardMessage from './CardMessage';

const Container = styled.div`
  width: 100%;
  height: 420px;
  border-radius: 24px;
  background: ${FestivalPassColor.SURFACE};
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

interface ViewPlaceholderProps {
  hasError: boolean;
  onRetry: () => void;
}

function ViewPlaceholder({ hasError, onRetry }: ViewPlaceholderProps) {
  return <Container>{hasError && <CardMessage onRetry={onRetry}>축제 패스를 불러오지 못했어요.</CardMessage>}</Container>;
}

export default ViewPlaceholder;
