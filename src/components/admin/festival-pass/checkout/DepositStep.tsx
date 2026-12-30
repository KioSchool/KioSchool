import { useState } from 'react';
import type { FestivalPassRequest } from '@@types/festivalPass';
import type { FestivalPassLocation } from '@constants/analytics';
import type { FestivalPassOffer } from '@utils/festivalPass';
import CheckoutModal from './CheckoutModal';
import DepositWaitingModal from './DepositWaitingModal';
import DepositorNameModal from './DepositorNameModal';

interface DepositStepProps {
  workspaceId: number;
  offer: FestivalPassOffer | null;
  request: FestivalPassRequest | null;
  // 결제 창을 연 곳. 닫혀 있으면 null
  checkoutLocation: FestivalPassLocation | null;
  isNameFormOpen: boolean;
  onOpenCheckout: () => void;
  onCloseCheckout: () => void;
  onCloseNameForm: () => void;
}

/** 결제 창, 입금 확인 중 안내, 보낸 이름 입력을 차례로 띄운다 */
function DepositStep({ workspaceId, offer, request, checkoutLocation, isNameFormOpen, onOpenCheckout, onCloseCheckout, onCloseNameForm }: DepositStepProps) {
  const [isWaitingOpen, setIsWaitingOpen] = useState(false);

  if (checkoutLocation && offer) {
    return (
      <CheckoutModal
        workspaceId={workspaceId}
        offer={offer}
        location={checkoutLocation}
        hasOpenRequest={request !== null}
        onClose={onCloseCheckout}
        onSubmitted={() => {
          setIsWaitingOpen(true);
          onCloseCheckout();
        }}
      />
    );
  }

  if (isNameFormOpen && request) return <DepositorNameModal workspaceId={workspaceId} request={request} onClose={onCloseNameForm} />;

  if (isWaitingOpen && request) {
    return (
      <DepositWaitingModal
        onClose={() => setIsWaitingOpen(false)}
        onReopenCheckout={() => {
          setIsWaitingOpen(false);
          onOpenCheckout();
        }}
      />
    );
  }

  return null;
}

export default DepositStep;
