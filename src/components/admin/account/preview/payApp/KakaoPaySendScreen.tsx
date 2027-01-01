import styled from '@emotion/styled';
import { RiArrowLeftLine, RiBankLine, RiInformationLine } from '@remixicon/react';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { Color } from '@resources/colors';
import { Account } from '@@types/index';
import { formatCurrency } from '@utils/formatNumber';
import { getShortBankName } from '@utils/payMethods';
import { SAMPLE_AMOUNT, SAMPLE_AMOUNT_IN_KOREAN } from '@components/admin/account/preview/previewConstants';
import PayAppKeypad from './PayAppKeypad';
import PayAppStatusBar from './PayAppStatusBar';
import { AppHeader, HomeIndicator, PAY_APP_COLOR, Screen, SubmitButton } from './payAppStyles';

const KEYPAD_ROW_HEIGHT = 49;
const QUICK_AMOUNTS = ['+5만', '+10만', '+100만', '전액'];

const Header = styled(AppHeader)`
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const Body = styled.div`
  flex: 1;
  min-height: 0;
  padding-top: 11px;
  overflow: hidden;
  text-align: center;
  ${colFlex({ align: 'center' })}
`;

const BankTile = styled.div`
  flex-shrink: 0;
  width: 75px;
  height: 75px;
  margin-bottom: 11px;
  border-radius: 19px;
  background: ${PAY_APP_COLOR.TILE};
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const Detail = styled.span`
  color: ${PAY_APP_COLOR.TEXT_DIM};
  font-size: 18px;
  line-height: 1.45;
`;

const Receiver = styled.strong`
  max-width: 100%;
  margin-top: 23px;
  font-size: 34px;
  font-weight: 700;
  line-height: 1.38;
  word-break: keep-all;
  overflow-wrap: anywhere;
  text-wrap: balance;
`;

const Amount = styled.strong`
  font-size: 34px;
  font-weight: 700;
  line-height: 1.38;
`;

const QuickAmounts = styled.div`
  flex-shrink: 0;
  margin-bottom: 11px;
  gap: 8px;
  ${rowFlex({ align: 'center' })}
`;

const QuickAmount = styled.span`
  flex: 1;
  height: 42px;
  border-radius: 21px;
  background: ${PAY_APP_COLOR.CHIP};
  color: ${PAY_APP_COLOR.CHIP_TEXT};
  font-size: 17px;
  white-space: nowrap;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const ConfirmButton = styled(SubmitButton)`
  margin-top: 7px;
  border-radius: 32px;
  background: ${PAY_APP_COLOR.KAKAOPAY_YELLOW};
  color: ${Color.BLACK};
`;

interface KakaoPaySendScreenProps {
  account: Account;
}

function KakaoPaySendScreen({ account }: KakaoPaySendScreenProps) {
  return (
    <Screen>
      <PayAppStatusBar />
      <Header>
        <RiArrowLeftLine size={32} />
        카카오페이
        <RiInformationLine size={34} />
      </Header>
      <Body>
        <BankTile>
          <RiBankLine size={36} />
        </BankTile>
        <Detail>{`${getShortBankName(account.bank.name)} ${account.accountNumber}`}</Detail>
        <Receiver>{account.accountHolder}님께</Receiver>
        <Amount>{formatCurrency(SAMPLE_AMOUNT)}</Amount>
        <Detail>{SAMPLE_AMOUNT_IN_KOREAN}</Detail>
      </Body>
      <QuickAmounts>
        {QUICK_AMOUNTS.map((label) => (
          <QuickAmount key={label}>{label}</QuickAmount>
        ))}
      </QuickAmounts>
      <PayAppKeypad rowHeight={KEYPAD_ROW_HEIGHT} />
      <ConfirmButton>확인</ConfirmButton>
      <HomeIndicator />
    </Screen>
  );
}

export default KakaoPaySendScreen;
