import { useEffect, useState } from 'react';
import { match } from 'ts-pattern';
import { buildTeamKakaoPayUrl, buildTeamTossUrl } from '@utils/teamAccount';
import { DONATION_PAY_METHOD, DonationMethod } from '@constants/data/customerDonationCopy';
import { PAY_METHOD_STYLE } from '@constants/data/payMethods';
import usePayAppPopup from './usePayAppPopup';

const buildOpenErrorMessage = (method: DonationMethod) =>
  `${PAY_METHOD_STYLE[DONATION_PAY_METHOD[method]].label}를 열지 못했어요. 팝업 차단을 풀고 다시 눌러 주세요.`;

const buildDonationUrl = (method: DonationMethod) =>
  match(method)
    .with('toss', () => buildTeamTossUrl())
    // 금액은 usePayAppPopup이 &amount=로 붙인다
    .with('kakaopay', () => buildTeamKakaoPayUrl())
    .exhaustive();

interface UseCustomerDonationActionParams {
  isActive: boolean;
  method: DonationMethod;
  amount: number;
  onDonate: () => void;
}

function useCustomerDonationAction({ isActive, method, amount, onDonate }: UseCustomerDonationActionParams) {
  const { openPayAppSync } = usePayAppPopup();
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    setErrorMessage('');
  }, [isActive, method]);

  const handleDonate = () => {
    if (!isActive) return;

    setErrorMessage('');
    try {
      const popup = openPayAppSync({ accountUrl: buildDonationUrl(method), amount });
      if (!popup) {
        setErrorMessage(buildOpenErrorMessage(method));
        return;
      }
    } catch {
      setErrorMessage(buildOpenErrorMessage(method));
      return;
    }
    onDonate();
  };

  return { errorMessage, handleDonate };
}

export default useCustomerDonationAction;
