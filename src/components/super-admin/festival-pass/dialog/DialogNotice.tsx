import styled from '@emotion/styled';
import { Color } from '@resources/colors';

const Container = styled.p<{ isWarning: boolean }>`
  margin: 0;
  padding: 14px 16px;
  border-radius: 12px;
  background: ${({ isWarning }) => (isWarning ? Color.KIO_ORANGE_FAINT : '#f7f8fa')};
  color: ${Color.TEXT_DEFAULT};
  font-size: 15px;
  line-height: 1.55;
  white-space: pre-line;
`;

interface DialogNoticeProps {
  children: string;
  isWarning?: boolean;
}

function DialogNotice({ children, isWarning = false }: DialogNoticeProps) {
  return <Container isWarning={isWarning}>{children}</Container>;
}

export default DialogNotice;
