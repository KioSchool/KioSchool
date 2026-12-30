import styled from '@emotion/styled';
import { Color, FestivalPassColor } from '@resources/colors';
import { formatCurrency, formatNumber } from '@utils/formatNumber';
import { ComparedMenuPrice, isCheapMenu, isExpensiveMenu } from '@utils/menuPrice';

const PERCENT = 100;

const Container = styled.li`
  min-height: 44px;
  border-bottom: 1px solid ${FestivalPassColor.LINE};
  display: grid;
  grid-template-columns: minmax(0, 1fr) 90px 210px 150px;
  align-items: center;

  &:last-of-type {
    border-bottom: none;
  }
`;

const Name = styled.strong`
  overflow: hidden;
  font-size: 15px;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const Price = styled.span<{ isOutside: boolean }>`
  color: ${({ isOutside }) => (isOutside ? FestivalPassColor.ACCENT_TEXT : FestivalPassColor.TEXT)};
  font-size: 15px;
  font-weight: ${({ isOutside }) => (isOutside ? 700 : 400)};
  text-align: right;
`;

const Track = styled.div`
  position: relative;
  height: 8px;
  margin-left: 14px;
  border-radius: 4px;
  background: #eff3f6;
`;

const Range = styled.span<{ fromPercent: number; widthPercent: number }>`
  position: absolute;
  top: 0;
  left: ${({ fromPercent }) => fromPercent}%;
  width: ${({ widthPercent }) => widthPercent}%;
  min-width: 8px;
  height: 8px;
  border-radius: 4px;
  background: #bfc7cf;
`;

const Dot = styled.span<{ percent: number }>`
  position: absolute;
  top: -3px;
  left: calc(${({ percent }) => percent}% - 7px);
  width: 10px;
  height: 10px;
  border: 2px solid ${Color.WHITE};
  border-radius: 50%;
  background: ${Color.KIO_ORANGE};
`;

const RangeLabel = styled.span<{ isOutside: boolean }>`
  color: ${({ isOutside }) => (isOutside ? FestivalPassColor.TEXT : FestivalPassColor.CAPTION)};
  font-size: 14px;
  font-weight: ${({ isOutside }) => (isOutside ? 700 : 400)};
  text-align: right;
`;

interface MenuPriceRowProps {
  menu: ComparedMenuPrice;
  maxPrice: number;
}

function MenuPriceRow({ menu, maxPrice }: MenuPriceRowProps) {
  const { name, price, priceP25, priceP75 } = menu;
  const isOutside = isExpensiveMenu(menu) || isCheapMenu(menu);
  const toTrackPercent = (value: number) => (value / maxPrice) * PERCENT;
  const rangeLabel = priceP25 === priceP75 ? formatCurrency(priceP25) : `${formatNumber(priceP25)} ~ ${formatCurrency(priceP75)}`;

  return (
    <Container>
      <Name title={name}>{name}</Name>
      <Price isOutside={isOutside}>{formatCurrency(price)}</Price>
      <Track aria-hidden="true">
        <Range fromPercent={toTrackPercent(priceP25)} widthPercent={toTrackPercent(priceP75 - priceP25)} />
        <Dot percent={toTrackPercent(price)} />
      </Track>
      <RangeLabel isOutside={isOutside}>{rangeLabel}</RangeLabel>
    </Container>
  );
}

export default MenuPriceRow;
