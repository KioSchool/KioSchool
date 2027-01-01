import { useId } from 'react';
import styled from '@emotion/styled';
import Modal from '@mui/material/Modal';
import { motion } from 'framer-motion';
import { match } from 'ts-pattern';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { resolveThanksCount } from '@utils/donation';
import useCustomerDonationModal from '@hooks/user/useCustomerDonationModal';
import useCustomerDonationAction from '@hooks/user/useCustomerDonationAction';
import useSheetDragDismiss from '@hooks/common/useSheetDragDismiss';
import triggerCharacter from '@resources/image/donation/c1-k-coding.webp';
import DonationDonateView from './donation/DonationDonateView';
import DonationThanksView from './donation/DonationThanksView';

const getTriggerLabel = (hasDonated: boolean) =>
  match(hasDonated)
    .with(true, () => '응원해 주셔서 고마워요')
    .otherwise(() => '키오스쿨 응원하기');

const getPanelTouchAction = (isScrollable: boolean) =>
  match(isScrollable)
    .with(true, () => 'pan-y')
    .otherwise(() => 'none');

const Container = styled.div`
  width: 100%;
`;

const TriggerRow = styled.div`
  width: 100%;
  padding: 2px 0;
  ${rowFlex({ justify: 'center', align: 'center' })};
`;

const Trigger = styled.button`
  height: 40px;
  padding: 0 16px 0 8px;
  border: 1px solid ${Color.BORDER_GREY};
  border-radius: 20px;
  background: ${Color.WHITE};
  color: ${Color.TEXT_DEFAULT};
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  gap: 6px;
  ${rowFlex({ justify: 'center', align: 'center' })};
`;

const TriggerCharacter = styled.img`
  height: 26px;
  object-fit: contain;
`;

const Overlay = styled(Modal)`
  position: fixed;
  inset: 0;
  background: rgba(70, 74, 77, 0.35);
  z-index: 3000;
  ${colFlex({ justify: 'end', align: 'stretch' })};
`;

const SheetPanel = styled(motion.div, { shouldForwardProp: (prop) => prop !== 'isScrollable' })<{ isScrollable: boolean }>`
  width: 100%;
  max-height: 92vh;
  box-sizing: border-box;
  padding: 0 20px max(16px, env(safe-area-inset-bottom));
  background: ${Color.WHITE};
  border-radius: 20px 20px 0 0;
  overflow-y: auto;
  position: relative;
  outline: none;
  touch-action: ${({ isScrollable }) => getPanelTouchAction(isScrollable)};
  ${colFlex({ justify: 'start', align: 'center' })};
`;

const GrabberArea = styled.div`
  flex-shrink: 0;
  align-self: stretch;
  padding: 10px 0 14px;
  touch-action: none;
  ${rowFlex({ justify: 'center', align: 'center' })};
`;

const Grabber = styled.div`
  width: 36px;
  height: 4px;
  border-radius: 2px;
  background: ${Color.DISABLED_GREY};
`;

const SheetContent = styled.div`
  width: 100%;
  max-width: 350px;
`;

interface CustomerDonationModalProps {
  orderId: string | null;
  workspaceId: string | null;
  eligible: boolean;
  initialTodayCount?: number;
}

function CustomerDonationModal({ orderId, workspaceId, eligible, initialTodayCount }: CustomerDonationModalProps) {
  const {
    isOpen,
    open,
    hasDonated,
    view,
    justDonated,
    copy,
    amount,
    todayCount,
    donationRank,
    method,
    selectAmount,
    selectMethod,
    donate,
    donateAgain,
    dismiss,
  } = useCustomerDonationModal({
    orderId,
    workspaceId,
    eligible,
    initialTodayCount,
  });
  const { errorMessage, handleDonate } = useCustomerDonationAction({
    isActive: isOpen && eligible && view === 'donate',
    method,
    amount,
    onDonate: donate,
  });
  const sheetDrag = useSheetDragDismiss(dismiss);

  const dialogTitleId = useId();
  if (!eligible) return null;

  const thanksCount = resolveThanksCount({ justDonated, rank: donationRank, todayCount });

  return (
    <Container>
      <TriggerRow>
        <Trigger type="button" onClick={open}>
          <TriggerCharacter src={triggerCharacter} alt="" />
          {getTriggerLabel(hasDonated)}
        </Trigger>
      </TriggerRow>
      <Overlay open={isOpen} onClose={sheetDrag.close} slotProps={{ backdrop: { invisible: true } }}>
        <SheetPanel
          ref={sheetDrag.panelRef}
          className={'customer-donation-modal'}
          role="dialog"
          aria-modal="true"
          aria-labelledby={dialogTitleId}
          tabIndex={-1}
          isScrollable={sheetDrag.isScrollable}
          drag="y"
          dragListener={false}
          dragControls={sheetDrag.dragControls}
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={{ top: 0, bottom: 1 }}
          dragMomentum={false}
          style={{ y: sheetDrag.y }}
          onPointerDown={sheetDrag.handlePanelPointerDown}
          onDrag={sheetDrag.handleDrag}
          onDragEnd={sheetDrag.handleDragEnd}
          onClickCapture={sheetDrag.handleClickCapture}
        >
          <GrabberArea onPointerDown={sheetDrag.handleGrabberPointerDown}>
            <Grabber />
          </GrabberArea>
          <SheetContent>
            {view === 'donate' && (
              <DonationDonateView
                copy={copy}
                amount={amount}
                method={method}
                todayCount={todayCount}
                titleId={dialogTitleId}
                errorMessage={errorMessage}
                onSelectAmount={selectAmount}
                onSelectMethod={selectMethod}
                onDonate={handleDonate}
                onDismiss={sheetDrag.close}
              />
            )}
            {view === 'thanks' && (
              <DonationThanksView
                titleId={dialogTitleId}
                justDonated={justDonated}
                thanksCount={thanksCount}
                onClose={sheetDrag.close}
                onDonateAgain={donateAgain}
              />
            )}
          </SheetContent>
        </SheetPanel>
      </Overlay>
    </Container>
  );
}

export default CustomerDonationModal;
