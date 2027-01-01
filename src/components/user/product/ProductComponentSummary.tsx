import { useEffect, useId, useRef, useState } from 'react';
import styled from '@emotion/styled';
import useFittingItemCount from '@hooks/user/useFittingItemCount';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import { ProductComponent } from '@@types/index';
import { formatProductComponent } from '@utils/productComponent';
import ProductComponentBubble from './ProductComponentBubble';

const COMPONENT_LABEL = '세트 구성';
const MAX_LINES = 2;
const LINE_HEIGHT_PX = 18;
const PADDING_TOP_PX = 3;
const MAX_LIST_HEIGHT_PX = LINE_HEIGHT_PX * MAX_LINES + PADDING_TOP_PX;

const Container = styled.div`
  position: relative;
  width: 100%;
`;

// 줄이 넘어갈 때 구성품 이름 중간이나 구분점 앞에서 끊기지 않게 구성품마다 따로 감싼다
const List = styled.ul<{ isSoldOut: boolean }>`
  margin: 0;
  padding: ${PADDING_TOP_PX}px 0 0;
  list-style: none;
  font-size: 12px;
  line-height: ${LINE_HEIGHT_PX}px;
  color: ${({ isSoldOut }) => (isSoldOut ? Color.DISABLED_GREY : Color.TEXT_DEFAULT)};
  word-break: keep-all;
  flex-wrap: wrap;
  column-gap: 4px;
  ${rowFlex({ align: 'center' })}
`;

const Label = styled.li<{ isSoldOut: boolean }>`
  margin-right: 1px;
  font-weight: 700;
  color: ${({ isSoldOut }) => (isSoldOut ? Color.DISABLED_GREY : Color.KIO_ORANGE_DARK)};
`;

const Item = styled.li<{ hasSeparator: boolean }>`
  max-width: 100%;

  &::after {
    content: ${({ hasSeparator }) => (hasSeparator ? "'·'" : 'none')};
    margin-left: 4px;
  }
`;

const MoreItem = styled.li`
  height: ${LINE_HEIGHT_PX}px;
  ${rowFlex({ align: 'center' })}
`;

const getMoreButtonColor = (isOpened: boolean, isSoldOut: boolean) => {
  if (isOpened) return Color.WHITE;
  if (isSoldOut) return Color.DISABLED_GREY;
  return Color.TEXT_SUBTLE;
};

// 알약이 작아 구성 두 줄 전체를 누를 수 있게 ::after로 넓힌다. 버튼에 position을 주면 넓힌 영역이 알약 크기로 줄어든다
const MoreButton = styled.button<{ isOpened: boolean; isSoldOut: boolean }>`
  padding: 1px 6px;
  border: none;
  border-radius: 999px;
  background: ${({ isOpened }) => (isOpened ? Color.TEXT_DEFAULT : Color.GREY_FAINT)};
  font-family: inherit;
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  color: ${({ isOpened, isSoldOut }) => getMoreButtonColor(isOpened, isSoldOut)};
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;

  &::after {
    content: '';
    position: absolute;
    inset: -2px 0 -3px;
  }
`;

interface ProductComponentSummaryProps {
  components: ProductComponent[];
  isSoldOut: boolean;
  overflowRight: number;
}

function ProductComponentSummary({ components, isSoldOut, overflowRight }: ProductComponentSummaryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);
  const bubbleId = useId();
  const [anchorX, setAnchorX] = useState<number | null>(null);
  const contentKey = components.map(formatProductComponent).join('|');
  const visibleCount = useFittingItemCount(listRef, contentKey, components.length, MAX_LIST_HEIGHT_PX);
  const visibleComponents = components.slice(0, visibleCount);
  const hiddenComponents = components.slice(visibleCount);
  const isOpened = anchorX !== null && hiddenComponents.length > 0;

  useEffect(() => {
    if (!isOpened) return undefined;

    const close = () => setAnchorX(null);
    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) close();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', close, true);
    window.addEventListener('resize', close);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', close, true);
      window.removeEventListener('resize', close);
    };
  }, [isOpened]);

  const handleMoreClick = () => {
    const button = moreButtonRef.current;
    if (isOpened || !button) {
      setAnchorX(null);
      return;
    }

    setAnchorX(button.offsetLeft + button.offsetWidth / 2);
  };

  return (
    <Container ref={containerRef}>
      <List ref={listRef} isSoldOut={isSoldOut}>
        <Label isSoldOut={isSoldOut}>{COMPONENT_LABEL}</Label>
        {visibleComponents.map((component, index) => (
          <Item key={component.displayOrder} hasSeparator={index < visibleComponents.length - 1}>
            {formatProductComponent(component)}
          </Item>
        ))}
        {hiddenComponents.length > 0 && (
          <MoreItem>
            <MoreButton
              ref={moreButtonRef}
              type="button"
              aria-label={`구성 ${hiddenComponents.length}개 더 보기`}
              aria-expanded={isOpened}
              aria-controls={bubbleId}
              isOpened={isOpened}
              isSoldOut={isSoldOut}
              onClick={handleMoreClick}
            >
              {`+${hiddenComponents.length}`}
            </MoreButton>
          </MoreItem>
        )}
      </List>
      {isOpened && <ProductComponentBubble id={bubbleId} components={hiddenComponents} anchorX={anchorX} overflowRight={overflowRight} />}
    </Container>
  );
}

export default ProductComponentSummary;
