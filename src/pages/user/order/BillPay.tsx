import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import styled from '@emotion/styled';
import { useAtomValue } from 'jotai';
import OrderStickyNavBar from '@components/user/order/OrderStickyNavBar';
import OrderPayContent from '@components/user/order/pay/OrderPayContent';
import OrderPayFooter from '@components/user/order/pay/OrderPayFooter';
import BankAccountCard from '@components/user/order/wait/BankAccountCard';
import useWorkspace from '@hooks/user/useWorkspace';
import usePayAppPopup from '@hooks/user/usePayAppPopup';
import { userWorkspaceAccountsAtom, userWorkspaceAtom } from '@jotai/user/atoms';
import { getBillPayButtonCaption, getBillPayButtonLabel } from '@constants/data/payMethods';
import { PaymentMethod } from '@@types/index';
import { getAvailablePayMethods, getCachedWorkspaceAccount, getDefaultPayMethod, getPayAppUrl, isPayApp } from '@utils/payMethods';
import { getBillSummaryText } from '@utils/tableBill';
import { Color } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';

const Container = styled.div`
  box-sizing: border-box;
  width: 100%;
  min-height: 100%;
  padding: 50px 0 150px;
  background: ${Color.WHITE};
`;

const AccountArea = styled.div`
  box-sizing: border-box;
  width: 100%;
  padding: 16px 20px 0;
  ${colFlex({ align: 'stretch' })}
`;

const InvalidMessage = styled.div`
  padding: 80px 20px;
  font-size: 15px;
  line-height: 1.6;
  color: ${Color.TEXT_SUBTLE};
  text-align: center;
`;

const parseAmount = (value: string | null) => {
  const amount = Number(value);
  if (!Number.isInteger(amount) || amount <= 0) return null;
  return amount;
};

function BillPay() {
  const [searchParams] = useSearchParams();
  const workspaceId = searchParams.get('workspaceId');
  const tableNo = searchParams.get('tableNo');
  const amount = parseAmount(searchParams.get('amount'));

  const workspace = useAtomValue(userWorkspaceAtom);
  const workspaceAccounts = useAtomValue(userWorkspaceAccountsAtom);
  const account = getCachedWorkspaceAccount(workspaceAccounts, workspaceId);
  const methods = getAvailablePayMethods(account);
  const { fetchWorkspace, fetchWorkspaceAccount } = useWorkspace();
  const { openPayAppSync } = usePayAppPopup();
  const [pickedMethod, setPickedMethod] = useState<PaymentMethod | null>(null);
  const [isAccountFetchFailed, setIsAccountFetchFailed] = useState(false);
  const selectedMethod = pickedMethod ?? getDefaultPayMethod(methods);

  useEffect(() => {
    fetchWorkspace(workspaceId);
    fetchWorkspaceAccount(workspaceId).catch(() => setIsAccountFetchFailed(true));
  }, []);

  if (amount === null) {
    return (
      <Container>
        <OrderStickyNavBar showNavBar={true} workspaceName={workspace.name} tableNo={tableNo} useShareButton={false} useLeftArrow={false} />
        <InvalidMessage>보낼 금액을 찾지 못했어요. 계산서의 QR을 다시 찍어 주세요.</InvalidMessage>
      </Container>
    );
  }

  const handlePayApp = () => {
    if (!isPayApp(selectedMethod)) return;
    openPayAppSync({ accountUrl: getPayAppUrl(account, selectedMethod), amount });
  };

  return (
    <Container>
      <OrderStickyNavBar showNavBar={true} workspaceName={workspace.name} tableNo={tableNo} useShareButton={false} useLeftArrow={false} />
      <OrderPayContent
        totalAmount={amount}
        summaryText={getBillSummaryText(tableNo)}
        accountHolder={account?.accountHolder}
        methods={methods}
        selected={selectedMethod}
        onSelect={setPickedMethod}
        isLoading={account === undefined && !isAccountFetchFailed}
        hideCustomerName
      />
      {selectedMethod === PaymentMethod.BANK_TRANSFER && account && (
        <AccountArea>
          <BankAccountCard account={account} />
        </AccountArea>
      )}
      {isPayApp(selectedMethod) && (
        <OrderPayFooter label={getBillPayButtonLabel(selectedMethod, amount)} caption={getBillPayButtonCaption(selectedMethod)} onClick={handlePayApp} />
      )}
    </Container>
  );
}

export default BillPay;
