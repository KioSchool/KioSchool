import styled from '@emotion/styled';
import { RiCheckLine } from '@remixicon/react';
import { FestivalPassColor } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

const Container = styled.div`
  width: 100%;
  box-sizing: border-box;
  padding: 14px 24px;
  gap: 10px;
  border-radius: 14px;
  background: ${FestivalPassColor.TINT};
  color: ${FestivalPassColor.ACCENT_TEXT};
  font-size: 15px;
  ${rowFlex({ align: 'center' })}
`;

const Message = styled.span`
  flex: 1;
  color: ${FestivalPassColor.TEXT};
`;

interface StartedStripProps {
  hasRecords: boolean;
}

function StartedStrip({ hasRecords }: StartedStripProps) {
  return (
    <Container role="status">
      <RiCheckLine size={18} aria-hidden="true" />
      <Message>이제 축제 패스를 쓸 수 있어요.</Message>
      {hasRecords && <strong>첫날 기록부터 볼 수 있어요</strong>}
    </Container>
  );
}

export default StartedStrip;
