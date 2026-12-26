import styled from '@emotion/styled';
import { RiArrowLeftLine } from '@remixicon/react';
import { colFlex } from '@styles/flexStyles';
import { Color } from '@resources/colors';
import { Account, PaymentMethod } from '@@types/index';
import { PAY_METHOD_STYLE } from '@constants/data/payMethods';
import { formatCurrency } from '@utils/formatNumber';
import { SAMPLE_AMOUNT, SAMPLE_BALANCE } from '@components/admin/account/preview/previewConstants';
import PayAppKeypad from './PayAppKeypad';
import PayAppStatusBar from './PayAppStatusBar';
import { AppHeader, HomeIndicator, PAY_APP_COLOR, Screen, SubmitButton } from './payAppStyles';

const KEYPAD_ROW_HEIGHT = 53;

const Header = styled(AppHeader)`
  gap: 28px;
`;

const Body = styled.div`
  flex: 1;
  min-height: 0;
  padding-top: 28px;
  gap: 24px;
  overflow: hidden;
  ${colFlex({ align: 'stretch' })}
`;

const Party = styled.div`
  color: ${PAY_APP_COLOR.TEXT_DIM};
  font-size: 28px;
  line-height: 1.3;
  word-break: keep-all;
  overflow-wrap: anywhere;
`;

const PartyName = styled.strong`
  color: ${PAY_APP_COLOR.TEXT};
  font-weight: 700;
`;

const PartyDetail = styled.div`
  font-size: 17px;
  line-height: 1.45;
`;

const Amount = styled.strong`
  font-size: 50px;
  font-weight: 700;
  line-height: 1.3;
`;

const NextButton = styled(SubmitButton)`
  margin-bottom: 11px;
  border-radius: 11px;
  background: ${PAY_METHOD_STYLE[PaymentMethod.TOSS].color};
  color: ${Color.WHITE};
`;

interface TossSendScreenProps {
  account: Account;
}

function TossSendScreen({ account }: TossSendScreenProps) {
  return (
    <Screen>
      <PayAppStatusBar />
      <Header>
        <RiArrowLeftLine size={32} />
        토스 송금
      </Header>
      <Body>
        <Party>
          <PartyName>내 통장</PartyName>에서
          <PartyDetail>잔액 {formatCurrency(SAMPLE_BALANCE)}</PartyDetail>
        </Party>
        <Party>
          <PartyName>{account.accountHolder}</PartyName> 계좌로
          <PartyDetail>{`${account.bank.name} ${account.accountNumber}`}</PartyDetail>
        </Party>
        <Amount>{formatCurrency(SAMPLE_AMOUNT)}</Amount>
      </Body>
      <NextButton>다음</NextButton>
      <PayAppKeypad rowHeight={KEYPAD_ROW_HEIGHT} />
      <HomeIndicator />
    </Screen>
  );
}

export default TossSendScreen;
