import styled from '@emotion/styled';
import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { GA_EVENT } from '@constants/analytics';
import { trackEvent } from '@utils/analytics';
import useCopyText from '@hooks/common/useCopyText';
import { Color, FestivalPassColor } from '@resources/colors';
import kakaopayLogo from '@resources/image/payment/kakaopay.png';
import tossLogo from '@resources/image/payment/toss.png';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { formatCurrency } from '@utils/formatNumber';
import { buildTeamKakaoPayUrl, buildTeamTossUrl, TEAM_ACCOUNT } from '@utils/teamAccount';
import PassButton from '@components/admin/festival-pass/common/PassButton';

const QR_SIZE = 168;
const RECIPIENT = `${TEAM_ACCOUNT.holder.name}(${TEAM_ACCOUNT.holder.team})`;
const BUTTON = { width: 256, height: 43, font: 14 };

const PAY_APPS = {
  TOSS: { label: '토스', logo: tossLogo, guide: '휴대폰으로 찍으면 토스가 열립니다', buildUrl: buildTeamTossUrl },
  KAKAOPAY: { label: '카카오페이', logo: kakaopayLogo, guide: '휴대폰으로 찍으면 카카오페이가 열립니다', buildUrl: buildTeamKakaoPayUrl },
} as const;

type PayApp = keyof typeof PAY_APPS;
const PAY_APP_KEYS: PayApp[] = ['TOSS', 'KAKAOPAY'];

const Container = styled.div`
  flex-shrink: 0;
  width: 312px;
  min-height: 459px;
  box-sizing: border-box;
  padding: 33px 28px;
  gap: 14px;
  border-radius: 16px;
  background: ${FestivalPassColor.SURFACE};
  ${colFlex({ align: 'center' })}
`;

const Tabs = styled.div`
  padding: 4px;
  gap: 4px;
  border-radius: 12px;
  background: #e6ecf0;
  ${rowFlex()}
`;

const Tab = styled.button<{ isActive: boolean }>`
  width: 122px;
  height: 42px;
  gap: 6px;
  border: none;
  border-radius: 10px;
  background: ${({ isActive }) => (isActive ? Color.WHITE : 'transparent')};
  color: ${({ isActive }) => (isActive ? FestivalPassColor.TEXT : FestivalPassColor.CAPTION)};
  font-family: inherit;
  font-size: 15px;
  font-weight: ${({ isActive }) => (isActive ? 700 : 400)};
  cursor: pointer;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const Logo = styled.img`
  width: 20px;
  height: 20px;
  object-fit: contain;
`;

const QrBox = styled.div`
  padding: 16px;
  border-radius: 10px;
  background: ${Color.WHITE};
  line-height: 0;
`;

const Guide = styled.strong`
  margin-top: 4px;
  font-size: 15px;
`;

const Recipient = styled.span`
  font-size: 14px;
`;

const Caption = styled.span`
  margin-bottom: 4px;
  color: ${FestivalPassColor.CAPTION};
  font-size: 13px;
`;

const AccountRow = styled.div`
  width: 100%;
  font-size: 14px;
  ${rowFlex({ justify: 'space-between' })}
`;

const AccountTitle = styled.strong`
  width: 100%;
  margin-bottom: 6px;
  font-size: 16px;
`;

const Label = styled.span`
  color: ${FestivalPassColor.CAPTION};
`;

const Value = styled.strong``;

const Spacer = styled.span`
  flex: 1;
`;

interface PaymentPanelProps {
  workspaceId: number;
  amount: number;
}

function PaymentPanel({ workspaceId, amount }: PaymentPanelProps) {
  const { copyText } = useCopyText();
  const [payApp, setPayApp] = useState<PayApp>('TOSS');
  const [isAccountShown, setIsAccountShown] = useState(false);
  const { guide, buildUrl } = PAY_APPS[payApp];

  const trackPayMethod = (method: string) => trackEvent(GA_EVENT.FESTIVAL_PASS_PAY_METHOD_SELECT, { workspace_id: workspaceId, method });

  const handlePayAppSelect = (key: PayApp) => {
    setPayApp(key);
    trackPayMethod(key.toLowerCase());
  };

  const handleAccountOpen = () => {
    setIsAccountShown(true);
    trackPayMethod('account');
  };

  if (isAccountShown) {
    return (
      <Container>
        <AccountTitle>계좌로 송금하기</AccountTitle>
        <AccountRow>
          <Label>은행</Label>
          <Value>{TEAM_ACCOUNT.bankName}</Value>
        </AccountRow>
        <AccountRow>
          <Label>계좌번호</Label>
          <Value>{TEAM_ACCOUNT.accountNumber}</Value>
        </AccountRow>
        <AccountRow>
          <Label>받는 사람</Label>
          <Value>{RECIPIENT}</Value>
        </AccountRow>
        <AccountRow>
          <Label>금액</Label>
          <Value>{formatCurrency(amount)}</Value>
        </AccountRow>
        <Spacer />
        <PassButton {...BUTTON} onClick={() => copyText(`${TEAM_ACCOUNT.bankName} ${TEAM_ACCOUNT.accountNumber}`, '계좌번호를 복사했습니다.')}>
          계좌번호 복사하기
        </PassButton>
        <PassButton {...BUTTON} variant="outline" onClick={() => setIsAccountShown(false)}>
          QR로 돌아가기
        </PassButton>
      </Container>
    );
  }

  return (
    <Container>
      <Tabs role="tablist" aria-label="송금할 앱">
        {PAY_APP_KEYS.map((key) => (
          <Tab key={key} type="button" role="tab" aria-selected={key === payApp} isActive={key === payApp} onClick={() => handlePayAppSelect(key)}>
            <Logo src={PAY_APPS[key].logo} alt="" />
            {PAY_APPS[key].label}
          </Tab>
        ))}
      </Tabs>
      <QrBox>
        <QRCodeSVG value={buildUrl(amount)} size={QR_SIZE} />
      </QrBox>
      <Guide>{guide}</Guide>
      <Recipient>
        받는 사람 <Value>{RECIPIENT}</Value>
      </Recipient>
      <Caption>계좌와 금액은 이미 들어가 있습니다</Caption>
      <PassButton {...BUTTON} variant="outline" onClick={handleAccountOpen}>
        QR이 안 되면 계좌로 송금하기
      </PassButton>
    </Container>
  );
}

export default PaymentPanel;
