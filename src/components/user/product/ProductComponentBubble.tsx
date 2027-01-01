import styled from '@emotion/styled';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import { ProductComponent } from '@@types/index';
import { formatProductComponent } from '@utils/productComponent';

const BUBBLE_Z_INDEX = 20;
const TAIL_WIDTH_PX = 14;
const TAIL_HEIGHT_PX = 7;
const TAIL_OFFSET_PX = 40;

const getBubbleLeft = (anchorX: number) => Math.max(anchorX - TAIL_OFFSET_PX, 0);

const Container = styled.div<{ anchorX: number; overflowRight: number }>`
  position: absolute;
  top: calc(100% + ${TAIL_HEIGHT_PX}px);
  left: ${({ anchorX }) => getBubbleLeft(anchorX)}px;
  z-index: ${BUBBLE_Z_INDEX};
  width: max-content;
  max-width: ${({ anchorX, overflowRight }) => `calc(100% + ${overflowRight - getBubbleLeft(anchorX)}px)`};
  padding: 9px 12px;
  border-radius: 8px;
  box-sizing: border-box;
  background: ${Color.TEXT_DEFAULT};
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);

  &::before {
    content: '';
    position: absolute;
    bottom: 100%;
    left: ${({ anchorX }) => anchorX - getBubbleLeft(anchorX) - TAIL_WIDTH_PX / 2}px;
    width: ${TAIL_WIDTH_PX}px;
    height: ${TAIL_HEIGHT_PX}px;
    background: ${Color.TEXT_DEFAULT};
    clip-path: polygon(50% 0, 100% 100%, 0 100%);
  }
`;

const List = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 13px;
  line-height: 20px;
  color: ${Color.WHITE};
  word-break: keep-all;
  flex-wrap: wrap;
  column-gap: 4px;
  ${rowFlex({ align: 'center' })}
`;

const Item = styled.li`
  max-width: 100%;

  &:not(:last-of-type)::after {
    content: '·';
    margin-left: 4px;
  }
`;

interface ProductComponentBubbleProps {
  id: string;
  components: ProductComponent[];
  anchorX: number;
  overflowRight: number;
}

function ProductComponentBubble({ id, components, anchorX, overflowRight }: ProductComponentBubbleProps) {
  return (
    <Container id={id} anchorX={anchorX} overflowRight={overflowRight}>
      <List>
        {components.map((component) => (
          <Item key={component.displayOrder}>{formatProductComponent(component)}</Item>
        ))}
      </List>
    </Container>
  );
}

export default ProductComponentBubble;
