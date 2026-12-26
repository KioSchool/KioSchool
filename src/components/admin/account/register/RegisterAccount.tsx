import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from '@emotion/styled';
import { useAtomValue, useSetAtom } from 'jotai';
import SelectWithOptions from '@components/common/select/SelectWithOptions';
import useAdminUser from '@hooks/admin/useAdminUser';
import { colFlex, rowFlex } from '@styles/flexStyles';
import NewAppInput from '@components/common/input/NewAppInput';
import { adminBanksAtom, adminUserAtom } from '@jotai/admin/atoms';
import { externalSidebarAtom } from '@jotai/atoms';
import { normalizeAccountNumber } from '@utils/formatNumber';
import { hasRegisteredAccount } from '@utils/payMethods';
import NewCommonButton from '@components/common/button/NewCommonButton';
import { RIGHT_SIDEBAR_ACTION } from '@@types/index';
import { ACCOUNT_HOLDER_MANUAL, ACCOUNT_INFO, ACCOUNT_REGISTER_PAY_APP_HINT, ACCOUNT_REGISTER_RESULT } from '@constants/data/accountData';
import { ADMIN_ROUTES } from '@constants/routes';
import { Color } from '@resources/colors';
import AccountHolderField from './AccountHolderField';

const Container = styled.div`
  width: 100%;
  height: 100%;
  gap: 24px;
  padding: 10px 0 58px 0;
  ${colFlex({ justify: 'space-between', align: 'center' })};
`;

const InputContainer = styled.div`
  width: 100%;
  gap: 10px;
  color: ${Color.TEXT_DEFAULT};
  ${colFlex({ justify: 'center', align: 'start' })};
`;

const InputLabel = styled.div`
  width: 100%;
  font-size: 16px;
  font-weight: 700;
  ${colFlex({ justify: 'center', align: 'start' })};
`;

const InputColContainer = styled.div`
  width: 100%;
  gap: 4px;
  ${colFlex({ justify: 'center', align: 'center' })};
`;

const SubmitContainer = styled.div`
  gap: 10px;
  ${rowFlex({ justify: 'end', align: 'center' })};
`;

const BottomContainer = styled.div`
  width: 100%;
  gap: 12px;
  ${colFlex({ justify: 'center', align: 'end' })};
`;

const PayAppHint = styled.div`
  color: ${Color.MUTED_GREY};
  font-size: 13px;
`;

function RegisterAccount() {
  const { fetchBanks, registerAccount } = useAdminUser();
  const navigate = useNavigate();
  const banks = useAtomValue(adminBanksAtom);
  const account = useAtomValue(adminUserAtom).account;
  const accountNumberRef = useRef<HTMLInputElement>(null);
  const accountHolderRef = useRef<HTMLInputElement>(null);
  const [selectedBankId, setSelectedBankId] = useState<string>('');
  const [isHolderInputVisible, setIsHolderInputVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setExternalSidebar = useSetAtom(externalSidebarAtom);

  const closeSidebar = () => {
    setExternalSidebar({ action: RIGHT_SIDEBAR_ACTION.CLOSE });
  };

  useEffect(() => {
    fetchBanks();
  }, []);

  const filteredBanks = banks.map((bank) => ({
    id: bank.id,
    name: bank.name,
  }));

  const allBanks = [{ id: '', name: '은행을 선택해주세요.' }, ...filteredBanks];

  const handleSelect = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedBankId(event.target.value);
  };

  const handleAccountNumberChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    event.target.value = normalizeAccountNumber(event.target.value);
  };

  const handleReset = () => {
    setSelectedBankId('');
    setIsHolderInputVisible(false);

    if (accountNumberRef.current) {
      accountNumberRef.current.value = '';
    }
  };

  const registerHandler = async () => {
    const accountNumber = normalizeAccountNumber(accountNumberRef.current?.value ?? '');

    if (selectedBankId === '') {
      alert('은행을 선택해주세요.');
      return;
    }

    if (!accountNumber || accountNumber.trim() === '') {
      alert('계좌번호를 입력해주세요.');
      return;
    }

    if (accountNumberRef.current) {
      accountNumberRef.current.value = accountNumber;
    }

    const accountHolder = accountHolderRef.current?.value.trim();

    if (isHolderInputVisible && !accountHolder) {
      alert(ACCOUNT_HOLDER_MANUAL.EMPTY_ALERT);
      return;
    }

    const isFirstRegistration = !hasRegisteredAccount(account);
    setIsSubmitting(true);
    const response = await registerAccount(Number(selectedBankId), accountNumber, accountHolder, () => setIsHolderInputVisible(true));
    setIsSubmitting(false);

    if (response) {
      alert(
        `${ACCOUNT_REGISTER_RESULT.TITLE}\n\n${ACCOUNT_INFO.HOLDER_LABEL}: ${response.account?.accountHolder ?? ''}\n\n${ACCOUNT_REGISTER_RESULT.CONFIRM_HINT}`,
      );
      handleReset();
      closeSidebar();

      if (isFirstRegistration) {
        navigate(ADMIN_ROUTES.HOME);
      }
    }
  };

  return (
    <Container>
      <InputContainer>
        <InputColContainer>
          <InputLabel>은행명</InputLabel>
          <SelectWithOptions options={allBanks} isUseDefaultOption={false} onChange={handleSelect} width={'220px'} value={selectedBankId} />
        </InputColContainer>
        <InputColContainer>
          <InputLabel>계좌번호</InputLabel>
          <NewAppInput
            placeholder={'(-)를 제외한 계좌번호를 입력해주세요.'}
            type={'text'}
            ref={accountNumberRef}
            width={220}
            height={50}
            onChange={handleAccountNumberChange}
          />
        </InputColContainer>
        {isHolderInputVisible && <AccountHolderField inputRef={accountHolderRef} />}
      </InputContainer>
      <BottomContainer>
        <PayAppHint>{ACCOUNT_REGISTER_PAY_APP_HINT}</PayAppHint>
        <SubmitContainer>
          <NewCommonButton onClick={handleReset} disabled={isSubmitting} customSize={{ width: 106, height: 40 }} color="blue_gray">
            초기화
          </NewCommonButton>
          <NewCommonButton onClick={registerHandler} isLoading={isSubmitting} customSize={{ width: 106, height: 40 }}>
            편집 완료
          </NewCommonButton>
        </SubmitContainer>
      </BottomContainer>
    </Container>
  );
}

export default RegisterAccount;
