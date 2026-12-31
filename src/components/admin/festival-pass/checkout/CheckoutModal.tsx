import styled from '@emotion/styled';
import { useEffect, useState } from 'react';
import type { FestivalPassPaymentInfo } from '@@types/festivalPass';
import { FestivalPassLocation, GA_EVENT } from '@constants/analytics';
import useFestivalPassFetch from '@hooks/admin/useFestivalPassFetch';
import useFestivalPassRequest from '@hooks/admin/useFestivalPassRequest';
import { rowFlex } from '@styles/flexStyles';
import { notifyActionFailure } from '@utils/actionFailure';
import { trackEvent } from '@utils/analytics';
import type { FestivalPassOffer } from '@utils/festivalPass';
import CardMessage from '@components/admin/festival-pass/common/CardMessage';
import PassModal from '@components/admin/festival-pass/common/PassModal';
import CheckoutSteps from './CheckoutSteps';
import PaymentPanel from './PaymentPanel';

const MODAL_WIDTH = 860;

const Content = styled.div`
  min-height: 500px;
  padding: 56px 36px 36px;
  gap: 36px;
  ${rowFlex({ align: 'flex-start' })}
`;

interface CheckoutModalProps {
  workspaceId: number;
  offer: FestivalPassOffer;
  location: FestivalPassLocation;
  hasOpenRequest: boolean;
  onClose: () => void;
  onSubmitted: () => void;
}

function CheckoutModal({ workspaceId, offer, location, hasOpenRequest, onClose, onSubmitted }: CheckoutModalProps) {
  const { data: paymentInfo, hasError, refetch } = useFestivalPassFetch<FestivalPassPaymentInfo>('/festival-pass/payment-info', { workspaceId });
  const { submitDeposit } = useFestivalPassRequest(workspaceId);
  const [isAgreed, setIsAgreed] = useState(hasOpenRequest);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    trackEvent(GA_EVENT.FESTIVAL_PASS_CHECKOUT_OPEN, { workspace_id: workspaceId, location });
  }, [workspaceId, location]);

  const handleSubmit = () => {
    setIsSubmitting(true);
    submitDeposit(location)
      .then(() => {
        trackEvent(GA_EVENT.FESTIVAL_PASS_DEPOSIT_REPORT, { workspace_id: workspaceId, location });
        onSubmitted();
      })
      .catch((error) => notifyActionFailure(error, '요청을 보내지 못했습니다. 잠시 후 다시 시도해 주세요.'))
      .finally(() => setIsSubmitting(false));
  };

  return (
    <PassModal title="축제 패스 시작하기" width={MODAL_WIDTH} onClose={onClose}>
      <Content>
        {hasError && <CardMessage onRetry={refetch}>입금할 금액을 불러오지 못했습니다.</CardMessage>}
        {paymentInfo && (
          <CheckoutSteps
            offer={offer}
            paymentInfo={paymentInfo}
            isAgreed={isAgreed}
            isSubmitting={isSubmitting}
            onAgreeChange={setIsAgreed}
            onSubmit={handleSubmit}
          />
        )}
        {paymentInfo && <PaymentPanel workspaceId={workspaceId} amount={paymentInfo.amount} />}
      </Content>
    </PassModal>
  );
}

export default CheckoutModal;
