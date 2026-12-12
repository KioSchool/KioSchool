import styled from '@emotion/styled';
import { QRCodeSVG } from 'qrcode.react';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { BillPillButton } from './billStyles';

const QR_SIZE_PX = 104;

const Container = styled.div`
  padding: 14px;
  gap: 16px;
  border-radius: 12px;
  border: 1px solid ${Color.BORDER_GREY};
  ${rowFlex({ align: 'center' })}
`;

const QrText = styled.div`
  flex: 1;
  gap: 4px;
  ${colFlex({ align: 'start' })}
`;

const QrTitle = styled.div`
  font-size: 15px;
  font-weight: 800;
  color: ${Color.TEXT_STRONG};
`;

const QrDescription = styled.div`
  font-size: 13px;
  line-height: 1.5;
  color: ${Color.TEXT_SUBTLE};
`;

const QrMethods = styled.div`
  margin-bottom: 4px;
  font-size: 12px;
  font-weight: 700;
  color: ${Color.TEXT_DEFAULT};
`;

interface TableBillQrBoxProps {
  url: string;
  amountText: string;
  methodsText: string;
  onExpand: () => void;
}

function TableBillQrBox({ url, amountText, methodsText, onExpand }: TableBillQrBoxProps) {
  return (
    <Container>
      <QRCodeSVG value={url} size={QR_SIZE_PX} level="M" />
      <QrText>
        <QrTitle>{`${amountText} 송금 QR`}</QrTitle>
        <QrDescription>찍으면 금액이 채워진 송금 화면이 열려요</QrDescription>
        <QrDescription>입금 확인은 지금처럼 은행 앱에서 해요</QrDescription>
        {methodsText && <QrMethods>{methodsText}</QrMethods>}
        <BillPillButton type="button" onClick={onExpand}>
          크게 보기
        </BillPillButton>
      </QrText>
    </Container>
  );
}

export default TableBillQrBox;
