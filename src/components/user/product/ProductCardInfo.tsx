import styled from '@emotion/styled';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { Product, ProductComponent } from '@@types/index';

const COMPONENT_LABEL = '세트 구성';

const getTextColor = (isSoldOut: boolean, color: string) => (isSoldOut ? Color.DISABLED_GREY : color);

const formatComponent = ({ name, quantity }: ProductComponent) => (quantity > 1 ? `${name} ${quantity}개` : name);

const Container = styled.div`
  width: calc(100% - 130px);
  gap: 3px;
  ${colFlex({ justify: 'center', align: 'start' })}
`;

const Name = styled.div<{ isSoldOut: boolean }>`
  font-size: 16px;
  font-weight: 700;
  color: ${({ isSoldOut }) => getTextColor(isSoldOut, Color.TEXT_STRONG)};
  line-height: 1.45;
`;

const SetBadge = styled.span<{ isSoldOut: boolean }>`
  display: inline-block;
  margin-left: 6px;
  padding: 3px 7px;
  border-radius: 999px;
  background: ${({ isSoldOut }) => (isSoldOut ? Color.GREY_FAINT : Color.KIO_ORANGE_FAINT)};
  font-size: 10px;
  line-height: 1.2;
  color: ${({ isSoldOut }) => getTextColor(isSoldOut, Color.KIO_ORANGE_DARK)};
  vertical-align: 2px;
`;

const Description = styled.div<{ isSoldOut: boolean }>`
  font-size: 13px;
  color: ${({ isSoldOut }) => getTextColor(isSoldOut, Color.TEXT_SUBTLE)};
  line-height: 1.45;
`;

// 줄이 넘어갈 때 구성품 이름 중간이나 구분점 앞에서 끊기지 않게 구성품마다 따로 감싼다
const ComponentSummary = styled.ul<{ isSoldOut: boolean }>`
  margin: 0;
  padding: 3px 0 0;
  list-style: none;
  font-size: 12px;
  line-height: 1.5;
  color: ${({ isSoldOut }) => getTextColor(isSoldOut, Color.TEXT_DEFAULT)};
  word-break: keep-all;
  flex-wrap: wrap;
  column-gap: 4px;
  ${rowFlex({ align: 'center' })}
`;

const ComponentLabel = styled.li<{ isSoldOut: boolean }>`
  margin-right: 1px;
  font-weight: 700;
  color: ${({ isSoldOut }) => getTextColor(isSoldOut, Color.KIO_ORANGE_DARK)};
`;

const ComponentItem = styled.li`
  max-width: 100%;

  &:not(:last-of-type)::after {
    content: '·';
    margin-left: 4px;
  }
`;

const DiscountRow = styled.div<{ isSoldOut: boolean }>`
  padding-top: 4px;
  font-size: 12px;
  line-height: 1.45;
  color: ${({ isSoldOut }) => getTextColor(isSoldOut, Color.KIO_ORANGE_DARK)};
  gap: 6px;
  ${rowFlex({ align: 'center' })}
`;

const OriginalPrice = styled.span<{ isSoldOut: boolean }>`
  color: ${({ isSoldOut }) => getTextColor(isSoldOut, Color.TEXT_HINT)};
  text-decoration: line-through;
`;

const Discount = styled.span`
  font-weight: 700;
`;

const Price = styled.div<{ isSoldOut: boolean; hasDiscount: boolean }>`
  padding-top: ${({ hasDiscount }) => (hasDiscount ? 0 : '4px')};
  font-size: 15px;
  font-weight: 700;
  color: ${({ isSoldOut }) => getTextColor(isSoldOut, Color.TEXT_DEFAULT)};
  line-height: 1.45;
`;

interface ProductCardInfoProps {
  product: Product;
  isSoldOut: boolean;
}

function ProductCardInfo({ product, isSoldOut }: ProductCardInfoProps) {
  const components = [...(product.components ?? [])].sort((a, b) => a.displayOrder - b.displayOrder);
  const discountPrice = product.discountPrice ?? 0;
  const hasDiscount = discountPrice > 0;

  return (
    <Container className="label-container">
      <Name isSoldOut={isSoldOut}>
        {product.name}
        {components.length > 0 && <SetBadge isSoldOut={isSoldOut}>세트</SetBadge>}
      </Name>
      <Description isSoldOut={isSoldOut}>{product.description}</Description>
      {components.length > 0 && (
        <ComponentSummary isSoldOut={isSoldOut}>
          <ComponentLabel isSoldOut={isSoldOut}>{COMPONENT_LABEL}</ComponentLabel>
          {components.map((component) => (
            <ComponentItem key={component.displayOrder}>{formatComponent(component)}</ComponentItem>
          ))}
        </ComponentSummary>
      )}
      {hasDiscount && (
        <DiscountRow isSoldOut={isSoldOut}>
          <OriginalPrice isSoldOut={isSoldOut}>{`${(product.price + discountPrice).toLocaleString()}원`}</OriginalPrice>
          <Discount>{`${discountPrice.toLocaleString()}원 할인`}</Discount>
        </DiscountRow>
      )}
      <Price isSoldOut={isSoldOut} hasDiscount={hasDiscount}>{`${product.price.toLocaleString()}원`}</Price>
    </Container>
  );
}

export default ProductCardInfo;
