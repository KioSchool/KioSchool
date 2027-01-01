import styled from '@emotion/styled';
import { match } from 'ts-pattern';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import type { FestivalPassOffer } from '@utils/festivalPass';
import { formatCurrency } from '@utils/formatNumber';
import PassButton from '@components/admin/festival-pass/common/PassButton';

const BUTTON_WIDTH = 400;
const BUTTON_HEIGHT = 56;
const BUTTON_FONT = 18;

const Container = styled.div<{ isOnLight: boolean }>`
  gap: 8px;
  color: ${({ isOnLight }) => (isOnLight ? '#4a4215' : FestivalPassColor.DARK_TEXT)};
  ${colFlex({ align: 'start' })}
`;

const PriceRow = styled.div`
  gap: 16px;
  ${rowFlex({ align: 'center' })}
`;

const RegularPrice = styled.del`
  font-size: 20px;
`;

const Price = styled.strong<{ isOnLight: boolean }>`
  color: ${({ isOnLight }) => (isOnLight ? FestivalPassColor.DARK : Color.WHITE)};
  font-size: 34px;
  font-weight: 700;
  line-height: 1.35;
`;

const Discount = styled.span<{ color: string }>`
  padding: 3px 10px;
  border: 1.5px solid ${({ color }) => color};
  border-radius: 100px;
  color: ${({ color }) => color};
  font-size: 14px;
  font-weight: 700;
  line-height: 1.4;
`;

const Caption = styled.p`
  margin: 0 0 8px;
  font-size: 15px;
  line-height: 1.5;
`;

const Note = styled.p`
  min-height: 20px;
  margin: 2px 0 0;
  font-size: 14px;
  line-height: 1.4;
`;

type HeroOfferTone = 'dark' | 'yellow' | 'pink';

interface HeroOfferProps {
  offer: FestivalPassOffer | null;
  isOwner: boolean;
  note?: string;
  tone?: HeroOfferTone;
  usesDarkButton?: boolean;
  onStart: () => void;
}

const getDiscountColor = (tone: HeroOfferTone): string =>
  match(tone)
    .with('dark', () => Color.KIO_ORANGE)
    .with('yellow', () => FestivalPassColor.DARK)
    .with('pink', () => Color.WHITE)
    .exhaustive();

function HeroOffer({ offer, isOwner, note, tone = 'dark', usesDarkButton = false, onStart }: HeroOfferProps) {
  const isOnLight = tone === 'yellow';
  if (!offer) {
    return (
      <Container isOnLight={isOnLight}>
        <Caption>지금은 축제 패스를 팔지 않아요.</Caption>
      </Container>
    );
  }

  const { price, regularPrice, discountPercent, seasonLabel, nextSeasonLabel, expiresOnLabel } = offer;
  const isDiscounted = price < regularPrice;
  const caption = isDiscounted
    ? `${expiresOnLabel}까지 ${formatCurrency(price)}, ${nextSeasonLabel}부터 ${formatCurrency(regularPrice)}`
    : `${expiresOnLabel}까지 쓸 수 있어요`;

  return (
    <Container isOnLight={isOnLight}>
      <PriceRow>
        {isDiscounted && <RegularPrice>{formatCurrency(regularPrice)}</RegularPrice>}
        <Price isOnLight={isOnLight}>{formatCurrency(price)}</Price>
        {isDiscounted && (
          <Discount color={getDiscountColor(tone)}>
            {seasonLabel} {discountPercent}% 할인
          </Discount>
        )}
      </PriceRow>
      <Caption>{caption}</Caption>
      <PassButton
        width={BUTTON_WIDTH}
        height={BUTTON_HEIGHT}
        font={BUTTON_FONT}
        variant={usesDarkButton ? 'dark' : 'primary'}
        disabled={!isOwner}
        onClick={onStart}
      >
        축제 패스 시작하기
      </PassButton>
      <Note>{isOwner ? note : '주점을 만든 계정으로 로그인하면 시작할 수 있어요'}</Note>
    </Container>
  );
}

export default HeroOffer;
