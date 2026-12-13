import styled from '@emotion/styled';
import NewCommonButton from '@components/common/button/NewCommonButton';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

const Container = styled.div`
  box-sizing: border-box;
  width: 100%;
  padding: 14px 18px;
  gap: 16px;
  border-radius: 12px;
  background: ${Color.LIGHT_GREY};
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const TextGroup = styled.div`
  gap: 2px;
  ${colFlex({ align: 'start' })}
`;

const Strong = styled.span`
  color: ${Color.TEXT_STRONG};
  font-size: 15px;
  font-weight: 700;
`;

const Sub = styled.span`
  color: ${Color.TEXT_SUBTLE};
  font-size: 13px;
`;

const Buttons = styled.div`
  flex-shrink: 0;
  gap: 8px;
  ${rowFlex({ align: 'center' })}
`;

interface PaymentModeSaveNoticeProps {
  modeLabel: string;
  isSaving: boolean;
  onRevert: () => void;
  onSave: () => void;
}

function PaymentModeSaveNotice({ modeLabel, isSaving, onRevert, onSave }: PaymentModeSaveNoticeProps) {
  return (
    <Container role="status">
      <TextGroup>
        <Strong>아직 저장하지 않았어요</Strong>
        <Sub>{`저장하면 새 주문부터 ${modeLabel}로 받아요.`}</Sub>
      </TextGroup>
      <Buttons>
        <NewCommonButton size="sm" color="blue_gray" onClick={onRevert}>
          되돌리기
        </NewCommonButton>
        <NewCommonButton size="sm" disabled={isSaving} onClick={onSave}>
          저장
        </NewCommonButton>
      </Buttons>
    </Container>
  );
}

export default PaymentModeSaveNotice;
