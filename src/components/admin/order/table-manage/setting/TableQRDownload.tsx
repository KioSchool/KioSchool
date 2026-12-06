import styled from '@emotion/styled';
import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAtomValue, useSetAtom } from 'jotai';
import QRCode from 'qrcode';
import { QRCodeCanvas } from 'qrcode.react';
import { downloadDataUrl, downloadQRGrid } from '@utils/qrCode';
import { notifyActionFailure } from '@utils/actionFailure';
import { needsQrDownload } from '@utils/onboarding';
import { getAdminWorkspacePath } from '@constants/routes';
import useOnboardingProgress from '@hooks/admin/useOnboardingProgress';
import { adminWorkspaceAtom } from '@jotai/admin/atoms';
import { externalSidebarAtom } from '@jotai/atoms';
import NewCommonButton from '@components/common/button/NewCommonButton';
import OnboardingActionHighlight from '@components/admin/order/table-manage/common/OnboardingActionHighlight';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { RIGHT_SIDEBAR_ACTION, Table } from '@@types/index';
import SettingSection from './SettingSection';

const Row = styled.div`
  width: 100%;
  gap: 8px;
  ${rowFlex({ justify: 'space-between', align: 'center' })};
`;

const TextBlock = styled.div`
  min-width: 0;
  gap: 2px;
  ${colFlex()};
`;

const RowTitle = styled.div`
  font-size: 13px;
  font-weight: 700;
  color: ${Color.GREY};
`;

const RowCaption = styled.div`
  font-size: 11px;
  color: ${Color.MUTED_GREY};
  word-break: keep-all;
`;

const QRContainer = styled.div`
  display: none;
`;

interface TableQRDownloadProps {
  workspaceId?: string;
  workspaceName: string;
  tables: Table[];
}

function TableQRDownload({ workspaceId, workspaceName, tables }: TableQRDownloadProps) {
  const QRCodeContainerRef = useRef<HTMLDivElement>(null);
  const baseUrl = location.origin;
  const navigate = useNavigate();
  const workspace = useAtomValue(adminWorkspaceAtom);
  const { progress, markQrDownloaded } = useOnboardingProgress();
  const setExternalSidebar = useSetAtom(externalSidebarAtom);
  const isQrOnboardingStep = needsQrDownload(workspace, progress, tables);

  const downloadAllQrCode = () => {
    downloadQRGrid(QRCodeContainerRef.current, `${workspaceName}-모든-QR코드.png`);
    if (!workspace.isOnboarding) return;

    markQrDownloaded();
    if (!isQrOnboardingStep) return;

    // 사이드바는 열어 둔 경로로 돌아오면 다시 열리므로, 개점 연습에서 테이블 화면을 가리지 않게 닫고 이동한다
    setExternalSidebar({ action: RIGHT_SIDEBAR_ACTION.CLOSE });
    navigate(getAdminWorkspacePath(workspace.id));
  };

  const downloadPreviewQrCode = () => {
    const previewUrl = `${baseUrl}/order?workspaceId=${workspaceId}&tableNo=1&preview=true`;

    QRCode.toDataURL(previewUrl, {
      width: 200,
      errorCorrectionLevel: 'H',
      margin: 5,
    })
      .then((dataUrl) => downloadDataUrl(dataUrl, '미리보기_QR코드.png'))
      .catch((err) => {
        notifyActionFailure(err, 'QR 코드를 만들지 못했습니다. 다시 시도해 주세요.');
      });
  };

  return (
    <SettingSection label="QR 코드">
      <Row>
        <TextBlock>
          <RowTitle>전체 QR</RowTitle>
          <RowCaption>모든 테이블 QR 한 장</RowCaption>
        </TextBlock>
        <OnboardingActionHighlight active={isQrOnboardingStep}>
          <NewCommonButton size="xs" color="blue_gray" onClick={downloadAllQrCode}>
            다운로드
          </NewCommonButton>
        </OnboardingActionHighlight>
      </Row>
      <Row>
        <TextBlock>
          <RowTitle>미리보기 QR</RowTitle>
          <RowCaption>주문 화면 미리보기용</RowCaption>
        </TextBlock>
        <NewCommonButton size="xs" color="blue_gray" onClick={downloadPreviewQrCode}>
          다운로드
        </NewCommonButton>
      </Row>
      <QRContainer ref={QRCodeContainerRef}>
        {tables.map((table) => (
          <QRCodeCanvas
            key={table.tableHash}
            value={`${baseUrl}/order?workspaceId=${workspaceId}&tableNo=${table.tableNumber}&tableHash=${table.tableHash}`}
            size={150}
            bgColor="#ffffff"
            fgColor="#000000"
            level="M"
          />
        ))}
      </QRContainer>
    </SettingSection>
  );
}

export default TableQRDownload;
