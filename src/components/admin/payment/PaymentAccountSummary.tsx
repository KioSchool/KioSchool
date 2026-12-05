import { useNavigate } from 'react-router-dom';
import styled from '@emotion/styled';
import NewCommonButton from '@components/common/button/NewCommonButton';
import { Badge } from '@components/admin/account/card/accountCardStyles';
import { Account, PaymentMethod } from '@@types/index';
import { ADMIN_ROUTES } from '@constants/routes';
import { PAY_METHOD_STYLE } from '@constants/data/payMethods';
import { getPayAppState, getPayAppUrl, hasRegisteredAccount, PAY_APP_STATE, PAY_APP_STATE_LABEL } from '@utils/payMethods';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

const Card = styled.section`
  box-sizing: border-box;
  width: 100%;
  padding: 20px 22px;
  gap: 24px;
  border-radius: 14px;
  border: 1px solid ${Color.BORDER_GREY};
  background: ${Color.WHITE};
  ${rowFlex({ align: 'center' })}
`;

const Info = styled.div`
  flex: 1;
  gap: 4px;
  ${colFlex({ align: 'start' })}
`;

const InfoLabel = styled.span`
  color: ${Color.TEXT_SUBTLE};
  font-size: 13px;
`;

const InfoValue = styled.span`
  color: ${Color.TEXT_STRONG};
  font-size: 16px;
  font-weight: 700;
`;

const Methods = styled.div`
  gap: 8px;
  ${rowFlex({ align: 'center' })}
`;

const MethodChip = styled.div`
  gap: 6px;
  color: ${Color.TEXT_DEFAULT};
  font-size: 13px;
  font-weight: 700;
  ${rowFlex({ align: 'center' })}
`;

const PAY_APPS = [PaymentMethod.TOSS, PaymentMethod.KAKAOPAY];
const BANK_COPY_LABEL = '계좌 복사';

interface PaymentAccountSummaryProps {
  account: Account | null;
}

function PaymentAccountSummary({ account }: PaymentAccountSummaryProps) {
  const navigate = useNavigate();
  const hasAccount = hasRegisteredAccount(account);
  const bankCopyState = getPayAppState(hasAccount, hasAccount);

  return (
    <Card>
      <Info>
        <InfoLabel>받는 계좌</InfoLabel>
        {account && hasAccount && <InfoValue>{`${account.bank.name} ${account.accountNumber} · ${account.accountHolder}`}</InfoValue>}
        {!hasAccount && <InfoValue>아직 계좌가 없어요</InfoValue>}
      </Info>
      <Methods>
        {PAY_APPS.map((method) => {
          const state = getPayAppState(hasAccount, Boolean(getPayAppUrl(account, method)));
          return (
            <MethodChip key={method}>
              {PAY_METHOD_STYLE[method].label}
              <Badge active={state === PAY_APP_STATE.ON}>{PAY_APP_STATE_LABEL[state]}</Badge>
            </MethodChip>
          );
        })}
        <MethodChip>
          {BANK_COPY_LABEL}
          <Badge active={bankCopyState === PAY_APP_STATE.ON}>{PAY_APP_STATE_LABEL[bankCopyState]}</Badge>
        </MethodChip>
      </Methods>
      <NewCommonButton size="sm" color="blue_gray" onClick={() => navigate(ADMIN_ROUTES.REGISTER_ACCOUNT)}>
        계좌 등록에서 바꾸기
      </NewCommonButton>
    </Card>
  );
}

export default PaymentAccountSummary;
