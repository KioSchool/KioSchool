import styled from '@emotion/styled';
import NewCommonButton from '@components/common/button/NewCommonButton';
import { Color } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';

const Container = styled.div`
  padding: 40px 20px;
  gap: 12px;
  border: 1px solid ${Color.BORDER_GREY};
  border-radius: 14px;
  background: ${Color.WHITE};
  color: ${Color.TEXT_SUBTLE};
  font-size: 14px;
  text-align: center;
  word-break: keep-all;
  ${colFlex({ justify: 'center', align: 'center' })}
`;

interface PassAdminMessageProps {
  children: string;
  onRetry?: () => void;
}

function PassAdminMessage({ children, onRetry }: PassAdminMessageProps) {
  return (
    <Container role="status">
      {children}
      {onRetry && (
        <NewCommonButton type="button" size="xs" color="blue_gray" onClick={onRetry}>
          다시 불러오기
        </NewCommonButton>
      )}
    </Container>
  );
}

export default PassAdminMessage;
