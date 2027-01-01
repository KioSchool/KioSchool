import { PointerEvent, useState } from 'react';
import styled from '@emotion/styled';
import { RiDeleteBinLine, RiPencilLine } from '@remixicon/react';

import defaultProductImage from '@resources/image/defaultWorkspaceImage.png';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { AdminProduct, Product, ProductStatus, ProductType } from '@@types/index';
import { getProductLinkInfo } from '@utils/productLink';

import ProductCardActionButton from './ProductCardActionButton';
import ProductLinkChip from './ProductLinkChip';
import SelectWithProductStatus from './SelectWithProductStatus';

const ACTION_ICON_SIZE = 16;

const Container = styled.article<{ isSellable: boolean }>`
  width: 100%;
  min-height: 142px;
  padding: 15px;
  border: 1px solid ${Color.BORDER_GREY};
  border-radius: 16px;
  box-sizing: border-box;
  background: ${({ isSellable }) => (isSellable ? Color.WHITE : Color.LIGHT_GREY)};
  gap: 16px;
  transition: border-color 0.18s ease, box-shadow 0.18s ease;
  ${rowFlex({ align: 'center' })}

  &:hover {
    border-color: ${Color.HEAVY_GREY};
    box-shadow: 0 7px 20px rgba(92, 92, 92, 0.08);
  }
`;

const Image = styled.img<{ isSellable: boolean }>`
  width: 110px;
  height: 110px;
  flex-shrink: 0;
  border: 1px solid ${Color.BORDER_GREY};
  border-radius: 12px;
  box-sizing: border-box;
  object-fit: cover;
  opacity: ${({ isSellable }) => (isSellable ? 1 : 0.55)};
`;

const Content = styled.div`
  flex: 1;
  min-width: 0;
  min-height: 110px;
  gap: 10px;
  ${colFlex({ justify: 'space-between' })}
`;

const Summary = styled.div`
  gap: 16px;
  ${rowFlex({ justify: 'space-between', align: 'flex-start' })}
`;

const Info = styled.div`
  flex: 1;
  min-width: 0;
  gap: 2px;
  ${colFlex()}
`;

const NameRow = styled.div`
  gap: 8px;
  ${rowFlex({ align: 'center' })}
`;

const TypeBadge = styled.span`
  flex-shrink: 0;
  padding: 3px 8px;
  border-radius: 999px;
  background: ${Color.KIO_ORANGE_FAINT};
  font-size: 11px;
  font-weight: 700;
  color: ${Color.KIO_ORANGE_DARK};
`;

const ProductName = styled.div<{ isSellable: boolean }>`
  min-width: 0;
  overflow: hidden;
  font-size: 18px;
  font-weight: 700;
  line-height: 22px;
  color: ${({ isSellable }) => (isSellable ? Color.TEXT_STRONG : Color.MUTED_GREY)};
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const Description = styled.div`
  overflow: hidden;
  font-size: 13px;
  line-height: 17px;
  color: ${Color.MUTED_GREY};
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const PriceRow = styled.div`
  gap: 8px;
  ${rowFlex({ align: 'baseline' })}
`;

const OriginalPrice = styled.span`
  font-size: 12px;
  color: ${Color.MUTED_GREY};
  text-decoration: line-through;
`;

const Discount = styled.span`
  font-size: 12px;
  font-weight: 700;
  color: ${Color.KIO_ORANGE};
`;

const Price = styled.strong<{ isSellable: boolean }>`
  font-size: 17px;
  line-height: 21px;
  color: ${({ isSellable }) => (isSellable ? Color.TEXT_STRONG : Color.MUTED_GREY)};
`;

const Controls = styled.div`
  cursor: default;
  gap: 8px;
  ${rowFlex({ align: 'center' })}
`;

interface ProductCardProps {
  product: Product | AdminProduct;
  onStatusChange?: (status: ProductStatus) => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

function isAdminProduct(product: Product | AdminProduct): product is AdminProduct {
  return 'effectiveStatus' in product;
}

// 드래그 센서가 pointerdown으로 시작하므로 카드 안 조작 영역에서는 드래그가 시작되지 않게 막는다
function stopDragStart(event: PointerEvent) {
  event.stopPropagation();
}

function ProductCard({ product, onStatusChange, onEdit, onDelete }: ProductCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const adminProduct = isAdminProduct(product) ? product : null;
  const effectiveStatus = adminProduct?.effectiveStatus ?? product.status;
  const isSellable = effectiveStatus === ProductStatus.SELLING;
  const isSetProduct = adminProduct?.type === ProductType.SET;
  const linkInfo = adminProduct && getProductLinkInfo(adminProduct);
  const hasControls = Boolean(onStatusChange || onEdit || onDelete);
  const originalPrice = adminProduct?.originalPrice;
  const discountPrice = adminProduct?.discountPrice ?? 0;

  return (
    <Container isSellable={isSellable} className="product-card-container">
      <Image
        isSellable={isSellable}
        src={imageFailed || !product.imageUrl ? defaultProductImage : product.imageUrl}
        alt={product.name}
        onError={() => setImageFailed(true)}
      />
      <Content>
        <Summary>
          <Info>
            <NameRow>
              <ProductName isSellable={isSellable}>{product.name}</ProductName>
              {isSetProduct && <TypeBadge>세트</TypeBadge>}
            </NameRow>
            <Description>{product.description}</Description>
            <PriceRow>
              {isSetProduct && discountPrice > 0 && originalPrice !== null && <OriginalPrice>{originalPrice?.toLocaleString()}원</OriginalPrice>}
              {isSetProduct && discountPrice > 0 && <Discount>{discountPrice.toLocaleString()}원 할인</Discount>}
              <Price isSellable={isSellable}>{product.price.toLocaleString()}원</Price>
            </PriceRow>
          </Info>
          {linkInfo && <ProductLinkChip linkInfo={linkInfo} onPointerDown={stopDragStart} />}
        </Summary>

        {hasControls && (
          <Controls onPointerDown={stopDragStart}>
            {onStatusChange && <SelectWithProductStatus currentStatus={product.status} onStatusChange={onStatusChange} />}
            {onEdit && (
              <ProductCardActionButton label="수정" onClick={onEdit}>
                <RiPencilLine size={ACTION_ICON_SIZE} />
              </ProductCardActionButton>
            )}
            {onDelete && (
              <ProductCardActionButton label="삭제" onClick={onDelete}>
                <RiDeleteBinLine size={ACTION_ICON_SIZE} />
              </ProductCardActionButton>
            )}
          </Controls>
        )}
      </Content>
    </Container>
  );
}

export default ProductCard;
