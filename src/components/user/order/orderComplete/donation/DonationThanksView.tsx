import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';
import { Color } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import { ThanksCountParts } from '@utils/donation';
import thanksCharacter from '@resources/image/donation/good.webp';
import DonationConfetti from './DonationConfetti';
import DonationSheetButton from './DonationSheetButton';

const popIn = keyframes`
  0% { transform: scale(0.6); opacity: 0; }
  70% { transform: scale(1.08); opacity: 1; }
  100% { transform: scale(1); }
`;

const Container = styled.div`
  width: 100%;
  gap: 16px;
  ${colFlex({ justify: 'start', align: 'stretch' })};
`;

const ThanksCharacter = styled.img`
  align-self: center;
  height: 96px;
  object-fit: contain;
  animation: ${popIn} 0.42s cubic-bezier(0.34, 1.4, 0.64, 1) both;
`;

const TextGroup = styled.div`
  gap: 6px;
  ${colFlex({ justify: 'start', align: 'stretch' })};
`;

const Title = styled.div`
  font-size: 18px;
  font-weight: 700;
  line-height: 1.4;
  color: ${Color.TEXT_STRONG};
  text-align: center;
  word-break: keep-all;
`;

const ThanksCount = styled.div`
  font-size: 15px;
  font-weight: 400;
  color: ${Color.TEXT_DEFAULT};
  text-align: center;

  strong {
    font-weight: 700;
    color: ${Color.TEXT_STRONG};
  }
`;

const AgainButton = styled.button`
  align-self: center;
  height: 40px;
  margin: 0;
  padding: 0 8px;
  border: none;
  background: none;
  color: ${Color.TEXT_SUBTLE};
  font-size: 13px;
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 3px;
  white-space: nowrap;
  cursor: pointer;
`;

interface DonationThanksViewProps {
  titleId: string;
  justDonated: boolean;
  thanksCount: ThanksCountParts | null;
  onClose: () => void;
  onDonateAgain: () => void;
}

function DonationThanksView({ titleId, justDonated, thanksCount, onClose, onDonateAgain }: DonationThanksViewProps) {
  return (
    <Container>
      {justDonated && <DonationConfetti />}
      <ThanksCharacter src={thanksCharacter} alt="키오스쿨 마스코트" />
      <TextGroup>
        <Title id={titleId}>응원해 주셔서 고마워요</Title>
        {thanksCount && (
          <ThanksCount>
            {thanksCount.prefix}
            {thanksCount.count != null && <strong>{thanksCount.count.toLocaleString()}</strong>}
            {thanksCount.suffix}
          </ThanksCount>
        )}
      </TextGroup>
      <DonationSheetButton onClick={onClose}>닫기</DonationSheetButton>
      <AgainButton type="button" onClick={onDonateAgain}>
        한 번 더 응원하기
      </AgainButton>
    </Container>
  );
}

export default DonationThanksView;
