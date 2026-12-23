import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import styled from '@emotion/styled';
import { QRCodeCanvas } from 'qrcode.react';
import QRCode from 'qrcode';
import { RiCloseLine, RiExternalLinkLine, RiImageLine } from '@remixicon/react';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { MODAL_ROOT_KEY } from '@hooks/useModal';
import { Table } from '@@types/index';
import { downloadDataUrl } from '@utils/qrCode';
import { notifyActionFailure } from '@utils/actionFailure';
import { PRACTICE_QR_GUIDE } from '@components/admin/workspace/onboarding/onboardingData';

const QR_DISPLAY_SIZE_PX = 220;
const QR_DOWNLOAD_SIZE_PX = 480;
const QR_DOWNLOAD_MARGIN = 5;

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background-color: rgba(70, 74, 77, 0.3);
  backdrop-filter: blur(2px);
  z-index: 2000;
  ${rowFlex({ justify: 'center', align: 'center' })};
`;

const Modal = styled.div`
  width: 340px;
  max-width: 92vw;
  box-sizing: border-box;
  background-color: ${Color.WHITE};
  border: 1px solid ${Color.BORDER_GREY};
  border-radius: 12px;
  box-shadow: 0 4px 20px 0 rgba(92, 92, 92, 0.05);
  padding: 20px;
  gap: 16px;
  z-index: 2001;
  ${colFlex({ align: 'center' })};
`;

const Header = styled.div`
  width: 100%;
  position: relative;
  ${colFlex({ align: 'center' })};
`;

const Title = styled.div`
  font-size: 17px;
  font-weight: 700;
  color: ${Color.BLACK};
`;
const Subtitle = styled.div`
  font-size: 13px;
  color: ${Color.GREY};
`;

const PracticeGuide = styled.div`
  margin-top: 10px;
  padding: 8px 12px;
  border-radius: 8px;
  background: ${Color.KIO_ORANGE_FAINT};
  color: ${Color.KIO_ORANGE};
  font-size: 13px;
  font-weight: 700;
  line-height: 1.5;
  text-align: center;
  word-break: keep-all;
`;

const CloseButton = styled.button`
  position: absolute;
  top: -4px;
  right: -4px;
  background: none;
  border: none;
  cursor: pointer;
  color: ${Color.GREY};
  padding: 4px;
  ${rowFlex({ justify: 'center', align: 'center' })};

  &:hover {
    color: ${Color.BLACK};
  }
`;

const QrWrapper = styled.div`
  padding: 16px;
  border: 1px solid #ececec;
  border-radius: 10px;
  ${rowFlex({ justify: 'center', align: 'center' })};
`;

const ActionColumn = styled.div`
  width: 100%;
  gap: 8px;
  ${colFlex()};
`;

const ActionButton = styled.button<{ primary?: boolean }>`
  width: 100%;
  height: 40px;
  box-sizing: border-box;
  border: none;
  border-radius: 40px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  gap: 6px;
  background-color: ${({ primary }) => (primary ? Color.KIO_ORANGE : Color.BORDER_GREY)};
  color: ${({ primary }) => (primary ? Color.WHITE : Color.TEXT_DEFAULT)};
  ${rowFlex({ justify: 'center', align: 'center' })};

  &:hover {
    background-color: ${({ primary }) => (primary ? '#ffaf70' : '#d9e3e8')};
  }
`;

interface TableQrModalProps {
  workspaceId: string | undefined;
  workspaceName: string;
  table: Table;
  showPracticeGuide?: boolean;
  onClose: () => void;
}

function TableQrModal({ workspaceId, workspaceName, table, showPracticeGuide = false, onClose }: TableQrModalProps) {
  const orderPageUrl = `${location.origin}/order?workspaceId=${workspaceId}&tableNo=${table.tableNumber}&tableHash=${table.tableHash}`;

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const handleOpenOrderPage = () => {
    window.open(orderPageUrl, '_blank');
  };

  const handleDownloadImage = async () => {
    try {
      const dataUrl = await QRCode.toDataURL(orderPageUrl, {
        width: QR_DOWNLOAD_SIZE_PX,
        errorCorrectionLevel: 'H',
        margin: QR_DOWNLOAD_MARGIN,
      });
      downloadDataUrl(dataUrl, `테이블${table.tableNumber} QR코드.png`);
    } catch (error) {
      notifyActionFailure(error, 'QR 코드를 만들지 못했습니다. 다시 시도해 주세요.');
    }
  };

  const modalNode = (
    <Overlay onClick={onClose}>
      <Modal onClick={(event) => event.stopPropagation()}>
        <Header>
          <CloseButton onClick={onClose} type="button">
            <RiCloseLine size={18} />
          </CloseButton>
          <Title>{table.tableNumber}번 테이블</Title>
          <Subtitle>{workspaceName}</Subtitle>
          {showPracticeGuide && <PracticeGuide>{PRACTICE_QR_GUIDE}</PracticeGuide>}
        </Header>
        <QrWrapper>
          <QRCodeCanvas value={orderPageUrl} size={QR_DISPLAY_SIZE_PX} bgColor="#ffffff" fgColor="#000000" level="H" />
        </QrWrapper>
        <ActionColumn>
          <ActionButton type="button" primary onClick={handleOpenOrderPage}>
            <RiExternalLinkLine size={16} />
            주문 화면 열기
          </ActionButton>
          <ActionButton type="button" onClick={handleDownloadImage}>
            <RiImageLine size={16} />
            이미지 저장
          </ActionButton>
        </ActionColumn>
      </Modal>
    </Overlay>
  );

  const modalRoot = document.getElementById(MODAL_ROOT_KEY);
  return modalRoot ? createPortal(modalNode, modalRoot) : modalNode;
}

export default TableQrModal;
