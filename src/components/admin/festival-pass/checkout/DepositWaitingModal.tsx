import styled from '@emotion/styled';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import PassButton from '@components/admin/festival-pass/common/PassButton';
import PassModal from '@components/admin/festival-pass/common/PassModal';

const MODAL_WIDTH = 480;

const Content = styled.div`
  padding: 36px 40px 32px;
  gap: 16px;
  text-align: center;
  ${colFlex({ align: 'center' })}
`;

const Title = styled.h2`
  margin: 0;
  font-size: 24px;
  line-height: 1.4;
`;

const Description = styled.p`
  margin: 0;
  color: ${FestivalPassColor.CAPTION};
  font-size: 15px;
  line-height: 23px;
  white-space: pre-line;
`;

const QrButton = styled.button`
  padding: 4px;
  border: none;
  background: none;
  color: ${Color.KIO_ORANGE_DARK};
  font-family: inherit;
  font-size: 14px;
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;
`;

interface DepositWaitingModalProps {
  onClose: () => void;
  onReopenCheckout: () => void;
}

function DepositWaitingModal({ onClose, onReopenCheckout }: DepositWaitingModalProps) {
  return (
    <PassModal title="입금을 확인하고 있습니다" width={MODAL_WIDTH} onClose={onClose} showCloseButton={false}>
      <Content>
        <Title>입금을 확인하고 있습니다</Title>
        <Description>
          {'보통 1시간 안에 확인됩니다.\n확인되면 축제 패스를 바로 쓸 수 있고,\n이메일과 주점 대시보드로 알려 드립니다.\n이 창은 닫아도 괜찮습니다.'}
        </Description>
        <PassButton width={400} height={46} font={15} onClick={onClose}>
          닫기
        </PassButton>
        <QrButton type="button" onClick={onReopenCheckout}>
          아직 송금하지 않았다면 QR 다시 보기
        </QrButton>
      </Content>
    </PassModal>
  );
}

export default DepositWaitingModal;
