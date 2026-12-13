import styled from '@emotion/styled';
import { Color } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import { DonationCopy, fillDonationAmount } from '@constants/data/customerDonationCopy';
import c1KCoding from '@resources/image/donation/c1-k-coding.webp';

const DEFAULT_CHARACTER = c1KCoding;

const Container = styled.div`
  width: 100%;
  gap: 8px;
  ${colFlex({ justify: 'start', align: 'center' })};
`;

const Character = styled.img`
  height: 64px;
  object-fit: contain;
`;

const Headline = styled.div`
  font-size: 18px;
  font-weight: 700;
  line-height: 1.4;
  color: ${Color.TEXT_STRONG};
  text-align: center;
  word-break: keep-all;
  text-wrap: balance;
`;

const TextGroup = styled.div`
  width: 100%;
  gap: 2px;
  ${colFlex({ justify: 'start', align: 'stretch' })};
`;

const StoryLine = styled.div`
  font-size: 15px;
  font-weight: 500;
  line-height: 1.55;
  color: ${Color.TEXT_DEFAULT};
  text-align: center;
  word-break: keep-all;
  text-wrap: balance;
`;

const ImpactLine = styled.div`
  font-size: 15px;
  font-weight: 400;
  line-height: 1.55;
  color: ${Color.TEXT_SUBTLE};
  text-align: center;
  word-break: keep-all;
  text-wrap: balance;

  strong {
    font-weight: 700;
    color: ${Color.TEXT_DEFAULT};
  }
`;

interface DonationSheetHeadProps {
  copy: DonationCopy;
  amount: number;
  titleId: string;
}

function DonationSheetHead({ copy, amount, titleId }: DonationSheetHeadProps) {
  return (
    <Container>
      <Character src={copy.amountCharacters[amount] ?? DEFAULT_CHARACTER} alt="키오스쿨 마스코트" />
      <Headline id={titleId}>{fillDonationAmount(copy.headline, amount, copy)}</Headline>
      <TextGroup>
        <StoryLine>{copy.story}</StoryLine>
        <ImpactLine>
          <strong>{`${amount.toLocaleString()}원`}</strong>
          {fillDonationAmount(copy.impact, amount, copy)}
        </ImpactLine>
      </TextGroup>
    </Container>
  );
}

export default DonationSheetHead;
