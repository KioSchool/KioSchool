import styled from '@emotion/styled';
import NewCommonButton from '@components/common/button/NewCommonButton';
import { FestivalPassColor } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';

const Container = styled.main`
  min-height: 100dvh;
  box-sizing: border-box;
  padding: 24px;
  gap: 8px;
  text-align: center;
  ${colFlex({ justify: 'center', align: 'center' })}
`;

const Title = styled.h1`
  margin: 0;
  font-size: 20px;
`;

const Description = styled.p`
  margin: 0 0 16px;
  color: ${FestivalPassColor.DARK_CAPTION};
  font-size: 15px;
  line-height: 1.5;
`;

interface SharedRecapNoticeProps {
  title: string;
  description: string;
  onRetry?: () => void;
}

function SharedRecapNotice({ title, description, onRetry }: SharedRecapNoticeProps) {
  return (
    <Container>
      <Title>{title}</Title>
      <Description>{description}</Description>
      {onRetry && (
        <NewCommonButton size="sm" onClick={onRetry}>
          다시 불러오기
        </NewCommonButton>
      )}
    </Container>
  );
}

export default SharedRecapNotice;
