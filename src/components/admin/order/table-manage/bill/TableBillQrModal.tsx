import { createPortal } from 'react-dom';
import styled from '@emotion/styled';
import { QRCodeSVG } from 'qrcode.react';
import { RiCloseLargeLine } from '@remixicon/react';
import NewCommonButton from '@components/common/button/NewCommonButton';
import { MODAL_ROOT_KEY } from '@hooks/useModal';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { expandButtonStyle } from '@styles/buttonStyles';

const LARGE_QR_SIZE_PX = 300;

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background-color: rgba(37, 40, 43, 0.55);
  z-index: 2002;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const Panel = styled.div`
  width: 560px;
  box-sizing: border-box;
  padding: 28px 40px 32px;
  gap: 18px;
  background-color: ${Color.WHITE};
  border-radius: 16px;
  ${colFlex({ align: 'center' })}
`;

const Head = styled.div`
  width: 100%;
  color: ${Color.TEXT_SUBTLE};
  font-size: 15px;
  font-weight: 700;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const CloseIcon = styled(RiCloseLargeLine)`
  width: 18px;
  height: 18px;
  ${expandButtonStyle}
`;

const AmountText = styled.div`
  color: ${Color.TEXT_STRONG};
  font-size: 34px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
`;

const QrFrame = styled.div`
  padding: 16px;
  border-radius: 16px;
  border: 1px solid ${Color.BORDER_GREY};
  ${colFlex({ align: 'center' })}
`;

const Guide = styled.div`
  gap: 4px;
  text-align: center;
  ${colFlex({ align: 'center' })}
`;

const GuideStrong = styled.span`
  color: ${Color.TEXT_STRONG};
  font-size: 17px;
  font-weight: 700;
`;

const GuideSub = styled.span`
  color: ${Color.TEXT_SUBTLE};
  font-size: 14px;
`;

interface TableBillQrModalProps {
  tableNumber: number;
  url: string;
  amountText: string;
  methodsText: string;
  onClose: () => void;
}

function TableBillQrModal({ tableNumber, url, amountText, methodsText, onClose }: TableBillQrModalProps) {
  const modalNode = (
    <Overlay onClick={onClose}>
      <Panel role="dialog" aria-label={`${tableNumber}번 테이블 송금 QR`} onClick={(event) => event.stopPropagation()}>
        <Head>
          {`${tableNumber}번 테이블 계산`}
          <CloseIcon onClick={onClose} />
        </Head>
        <AmountText>{amountText}</AmountText>
        <QrFrame>
          <QRCodeSVG value={url} size={LARGE_QR_SIZE_PX} level="M" />
        </QrFrame>
        <Guide>
          <GuideStrong>손님 폰 카메라로 찍으면 금액이 채워진 송금 화면이 열려요</GuideStrong>
          {methodsText && <GuideSub>{methodsText}</GuideSub>}
        </Guide>
        <NewCommonButton size="sm" color="blue_gray" onClick={onClose}>
          닫기
        </NewCommonButton>
      </Panel>
    </Overlay>
  );

  const modalRoot = document.getElementById(MODAL_ROOT_KEY);
  return modalRoot ? createPortal(modalNode, modalRoot) : modalNode;
}

export default TableBillQrModal;
