import { PointerEventHandler } from 'react';
import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { RiErrorWarningFill, RiLinkM } from '@remixicon/react';
import { match } from 'ts-pattern';
import { STATUS_OPTIONS } from '@constants/data/productData';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { ProductStatus } from '@@types/index';
import { PRODUCT_LINK_TONE, ProductLinkInfo, ProductLinkTone } from '@utils/productLink';

const TOOLTIP_Z_INDEX = 10;
const CHIP_ICON_SIZE = 12;
const TOOLTIP_DIVIDER_COLOR = 'rgba(255, 255, 255, 0.16)';

// focus-within을 쓰면 클릭으로 잡힌 포커스 때문에 마우스를 치워도 툴팁이 남는다
const Container = styled.div`
  position: relative;
  flex-shrink: 0;
  ${rowFlex({ align: 'center' })}

  &:hover > [role='tooltip'],
  &:focus-visible > [role='tooltip'] {
    visibility: visible;
    opacity: 1;
  }
`;

const getToneStyle = (tone: ProductLinkTone) =>
  match(tone)
    .with(
      PRODUCT_LINK_TONE.SOLD_OUT,
      () => css`
        border-color: ${Color.LIGHT_RED};
        background: ${Color.LIGHT_RED};
        color: ${Color.RED};
      `,
    )
    .with(
      PRODUCT_LINK_TONE.EMPTY,
      () => css`
        border-color: ${Color.BORDER_GREY};
        background: ${Color.WHITE};
        color: ${Color.TEXT_HINT};
      `,
    )
    .with(
      PRODUCT_LINK_TONE.DEFAULT,
      () => css`
        border-color: ${Color.GREY_FAINT};
        background: ${Color.GREY_FAINT};
        color: ${Color.TEXT_SUBTLE};
      `,
    )
    .exhaustive();

const Chip = styled.span<{ tone: ProductLinkTone }>`
  padding: 3px 7px;
  border: 1px solid transparent;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
  cursor: default;
  gap: 4px;
  ${({ tone }) => getToneStyle(tone)}
  ${rowFlex({ align: 'center' })}
`;

const Tooltip = styled.div`
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: ${TOOLTIP_Z_INDEX};
  width: 272px;
  padding: 10px 12px;
  border-radius: 8px;
  box-sizing: border-box;
  background: ${Color.TEXT_STRONG};
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.16);
  color: ${Color.WHITE};
  visibility: hidden;
  opacity: 0;
  transition: opacity 0.15s ease;
  pointer-events: none;
  gap: 6px;
  ${colFlex()}
`;

const TooltipTitle = styled.span`
  font-size: 12px;
  font-weight: 700;
`;

const ItemList = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  gap: 4px;
  ${colFlex()}
`;

const Item = styled.li`
  font-size: 12px;
  gap: 12px;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const ItemName = styled.span`
  min-width: 0;
  overflow: hidden;
  color: ${Color.HEAVY_GREY};
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const getItemStatusColor = (status: ProductStatus | null) =>
  match(status)
    .with(ProductStatus.SELLING, () => Color.WHITE)
    .with(ProductStatus.SOLD_OUT, () => Color.SOFT_RED)
    .otherwise(() => Color.TEXT_HINT);

const ItemStatus = styled.span<{ status: ProductStatus | null }>`
  flex-shrink: 0;
  font-weight: 700;
  color: ${({ status }) => getItemStatusColor(status)};
`;

const NoticeList = styled.div`
  padding-top: 6px;
  border-top: 1px solid ${TOOLTIP_DIVIDER_COLOR};
  font-size: 11px;
  line-height: 1.5;
  color: ${Color.HEAVY_GREY};
  gap: 4px;
  ${colFlex()}
`;

const Notice = styled.span``;

const getItemStatusLabel = (status: ProductStatus | null) => STATUS_OPTIONS.find((option) => option.value === status)?.label ?? '연결 안 함';

const renderIcon = (tone: ProductLinkTone) =>
  match(tone)
    .with(PRODUCT_LINK_TONE.SOLD_OUT, () => <RiErrorWarningFill size={CHIP_ICON_SIZE} />)
    .with(PRODUCT_LINK_TONE.DEFAULT, () => <RiLinkM size={CHIP_ICON_SIZE} />)
    .with(PRODUCT_LINK_TONE.EMPTY, () => null)
    .exhaustive();

interface ProductLinkChipProps {
  linkInfo: ProductLinkInfo;
  onPointerDown?: PointerEventHandler;
}

function ProductLinkChip({ linkInfo, onPointerDown }: ProductLinkChipProps) {
  const { tone, label, title, items, notices } = linkInfo;

  return (
    <Container tabIndex={0} onPointerDown={onPointerDown}>
      <Chip tone={tone}>
        {renderIcon(tone)}
        {label}
      </Chip>
      <Tooltip role="tooltip">
        <TooltipTitle>{title}</TooltipTitle>
        {items.length > 0 && (
          <ItemList>
            {items.map(({ key, name, status }) => (
              <Item key={key}>
                <ItemName>{name}</ItemName>
                <ItemStatus status={status}>{getItemStatusLabel(status)}</ItemStatus>
              </Item>
            ))}
          </ItemList>
        )}
        <NoticeList>
          {notices.map((notice) => (
            <Notice key={notice}>{notice}</Notice>
          ))}
        </NoticeList>
      </Tooltip>
    </Container>
  );
}

export default ProductLinkChip;
