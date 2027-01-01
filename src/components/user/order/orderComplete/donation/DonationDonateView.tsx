import styled from '@emotion/styled';
import { RiCloseLine } from '@remixicon/react';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { resolveDonationCountText } from '@utils/donation';
import { TEAM_ACCOUNT } from '@utils/teamAccount';
import { getPayButtonLabel, PAY_METHOD_STYLE } from '@constants/data/payMethods';
import { DONATION_AMOUNT_OPTIONS, DONATION_METHOD_OPTIONS, DONATION_PAY_METHOD, DonationCopy, DonationMethod } from '@constants/data/customerDonationCopy';
import DonationSegment, { DonationSegmentOption } from './DonationSegment';
import DonationSheetHead from './DonationSheetHead';
import DonationSheetButton from './DonationSheetButton';

const CLOSE_ICON_SIZE = 22;

const AMOUNT_SEGMENT_OPTIONS: readonly DonationSegmentOption<number>[] = DONATION_AMOUNT_OPTIONS.map((value) => ({
  value,
  label: `${value.toLocaleString()}원`,
}));

const METHOD_SEGMENT_OPTIONS: readonly DonationSegmentOption<DonationMethod>[] = DONATION_METHOD_OPTIONS.map((value) => {
  const style = PAY_METHOD_STYLE[DONATION_PAY_METHOD[value]];
  return { value, label: style.label, logo: style.logo, logoBordered: style.logoBordered };
});

const Container = styled.div`
  width: 100%;
  gap: 16px;
  ${colFlex({ justify: 'start', align: 'stretch' })};
`;

const CloseButton = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  width: 40px;
  height: 40px;
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  ${rowFlex({ justify: 'center', align: 'center' })};
`;

const ActionError = styled.p`
  margin: 0;
  color: ${Color.RED};
  font-size: 13px;
  line-height: 1.5;
  text-align: center;
  word-break: keep-all;
`;

const ButtonGroup = styled.div`
  gap: 8px;
  ${colFlex({ justify: 'start', align: 'stretch' })};
`;

const CountLine = styled.div`
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
  color: ${Color.TEXT_SUBTLE};
  text-align: center;
`;

const RecipientLine = styled.div`
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
  color: ${Color.TEXT_SUBTLE};
  text-align: center;
  word-break: keep-all;

  strong {
    font-weight: 700;
    color: ${Color.TEXT_DEFAULT};
  }
`;

interface DonationDonateViewProps {
  copy: DonationCopy;
  amount: number;
  method: DonationMethod;
  todayCount: number | null;
  titleId: string;
  errorMessage: string;
  onSelectAmount: (amount: number) => void;
  onSelectMethod: (method: DonationMethod) => void;
  onDonate: () => void;
  onDismiss: () => void;
}

function DonationDonateView({
  copy,
  amount,
  method,
  todayCount,
  titleId,
  errorMessage,
  onSelectAmount,
  onSelectMethod,
  onDonate,
  onDismiss,
}: DonationDonateViewProps) {
  const countText = resolveDonationCountText(todayCount);

  return (
    <Container>
      <CloseButton type="button" aria-label="후원 안내 닫기" onClick={onDismiss}>
        <RiCloseLine size={CLOSE_ICON_SIZE} color={Color.TEXT_HINT} />
      </CloseButton>
      <DonationSheetHead copy={copy} amount={amount} titleId={titleId} />
      <DonationSegment ariaLabel="후원 금액" options={AMOUNT_SEGMENT_OPTIONS} selected={amount} onSelect={onSelectAmount} />
      <DonationSegment ariaLabel="송금 방법" options={METHOD_SEGMENT_OPTIONS} selected={method} onSelect={onSelectMethod} />
      {errorMessage && <ActionError role="alert">{errorMessage}</ActionError>}
      <ButtonGroup>
        {countText && <CountLine>{countText}</CountLine>}
        <RecipientLine>
          <strong>{TEAM_ACCOUNT.holder.name}</strong>({TEAM_ACCOUNT.holder.team}) 통장으로 보내요
        </RecipientLine>
        <DonationSheetButton onClick={onDonate}>{getPayButtonLabel(DONATION_PAY_METHOD[method], amount)}</DonationSheetButton>
      </ButtonGroup>
    </Container>
  );
}

export default DonationDonateView;
