import styled from '@emotion/styled';
import { FestivalPassColor } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import PassButton from './PassButton';

const Container = styled.div`
  min-height: 72px;
  gap: 16px;
  color: ${FestivalPassColor.CAPTION};
  font-size: 15px;
  line-height: 1.6;
  ${rowFlex({ align: 'center' })}
`;

interface CardMessageProps {
  children: string;
  onRetry?: () => void;
}

function CardMessage({ children, onRetry }: CardMessageProps) {
  return (
    <Container role="status">
      {children}
      {onRetry && (
        <PassButton variant="outline" width={104} height={34} font={13} onClick={onRetry}>
          다시 불러오기
        </PassButton>
      )}
    </Container>
  );
}

export default CardMessage;
