import { useState } from 'react';
import styled from '@emotion/styled';
import { RiArrowRightLine } from '@remixicon/react';
import ScaledPhone from '@components/admin/account/preview/ScaledPhone';
import PreviewNavBar from '@components/admin/account/preview/PreviewNavBar';
import { LABEL_ROW_HEIGHT, PHONE_COLUMN_HEIGHT } from '@components/admin/account/preview/previewConstants';
import OrderPayContent from '@components/user/order/pay/OrderPayContent';
import OrderPayFooter from '@components/user/order/pay/OrderPayFooter';
import BankAccountCard from '@components/user/order/wait/BankAccountCard';
import { getBillPayButtonCaption, getBillPayButtonLabel } from '@constants/data/payMethods';
import { Account, PaymentMethod } from '@@types/index';
import { getBillSummaryText } from '@utils/tableBill';
import { getAvailablePayMethods, getDefaultPayMethod, isPayApp } from '@utils/payMethods';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import PostpaidOrderPreview from './PostpaidOrderPreview';

const SAMPLE_BILL_AMOUNT = 64000;
const SAMPLE_TABLE_NO = 3;

const Panel = styled.section`
  box-sizing: border-box;
  width: 100%;
  padding: 24px;
  gap: 40px;
  border-radius: 14px;
  background: ${Color.LIGHT_GREY};
  ${rowFlex({ justify: 'center', align: 'start' })}
`;

const Column = styled.div`
  gap: 10px;
  ${colFlex({ align: 'start' })}
`;

const LabelRow = styled.div`
  height: ${LABEL_ROW_HEIGHT}px;
  gap: 6px;
  color: ${Color.TEXT_SUBTLE};
  font-size: 12px;
  font-weight: 700;
  ${rowFlex({ align: 'center' })}
`;

const LabelHint = styled.span`
  color: ${Color.TEXT_HINT};
  font-weight: 400;
`;

const ScreenTop = styled.div`
  ${colFlex()}
`;

const AccountArea = styled.div`
  box-sizing: border-box;
  width: 100%;
  padding: 16px 20px 0;
  ${colFlex({ align: 'stretch' })}
`;

const Middle = styled.div`
  height: ${PHONE_COLUMN_HEIGHT}px;
  gap: 6px;
  color: ${Color.TEXT_SUBTLE};
  font-size: 12px;
  text-align: center;
  ${colFlex({ justify: 'center', align: 'center' })}
`;

interface PostpaidPreviewPanelProps {
  account: Account | null;
}

function PostpaidPreviewPanel({ account }: PostpaidPreviewPanelProps) {
  const methods = getAvailablePayMethods(account);
  const [pickedMethod, setPickedMethod] = useState<PaymentMethod | null>(null);
  const selected = pickedMethod ?? getDefaultPayMethod(methods);

  return (
    <Panel aria-label="손님에게 보이는 화면">
      <Column>
        <LabelRow>
          주문할 때<LabelHint>송금 화면 없이 바로 주문</LabelHint>
        </LabelRow>
        <ScaledPhone>
          <ScreenTop>
            <PreviewNavBar />
            <PostpaidOrderPreview />
          </ScreenTop>
        </ScaledPhone>
      </Column>
      <Middle>
        나갈 때
        <RiArrowRightLine size={22} color={Color.TEXT_HINT} />
      </Middle>
      <Column>
        <LabelRow>
          계산할 때<LabelHint>계산서 QR을 찍으면</LabelHint>
        </LabelRow>
        <ScaledPhone>
          <ScreenTop>
            <PreviewNavBar />
            <OrderPayContent
              totalAmount={SAMPLE_BILL_AMOUNT}
              summaryText={getBillSummaryText(SAMPLE_TABLE_NO)}
              accountHolder={account?.accountHolder}
              methods={methods}
              selected={selected}
              onSelect={setPickedMethod}
              isPreview
              hideCustomerName
            />
            {selected === PaymentMethod.BANK_TRANSFER && account && (
              <AccountArea>
                <BankAccountCard account={account} />
              </AccountArea>
            )}
          </ScreenTop>
          {isPayApp(selected) && (
            <OrderPayFooter fixed={false} label={getBillPayButtonLabel(selected, SAMPLE_BILL_AMOUNT)} caption={getBillPayButtonCaption(selected)} />
          )}
        </ScaledPhone>
      </Column>
    </Panel>
  );
}

export default PostpaidPreviewPanel;
