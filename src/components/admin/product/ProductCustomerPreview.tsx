import styled from '@emotion/styled';
import ProductCard from '@components/user/product/ProductCard';
import { CUSTOMER_SCREEN_WIDTH_PX } from '@constants/layout';
import defaultProductImage from '@resources/image/defaultWorkspaceImage.png';
import { Color } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import { defaultProductValue } from '@@types/defaultValues';
import { Product } from '@@types/index';

const PREVIEW_WIDTH_PX = 320;
const SCREEN_PADDING_PX = 18;
const SCREEN_BORDER_PX = 1;
const CUSTOMER_MENU_PADDING_PX = 20;
const CUSTOMER_MENU_WIDTH_PX = CUSTOMER_SCREEN_WIDTH_PX - CUSTOMER_MENU_PADDING_PX * 2;
// 손님 폰 폭으로 그린 뒤 줄여야 줄이 바뀌는 자리가 실제 손님 화면과 같다
const MENU_ZOOM = (PREVIEW_WIDTH_PX - (SCREEN_PADDING_PX + SCREEN_BORDER_PX) * 2) / CUSTOMER_MENU_WIDTH_PX;

const Container = styled.aside`
  width: ${PREVIEW_WIDTH_PX}px;
  gap: 14px;
  ${colFlex()}
`;

const Heading = styled.div`
  gap: 3px;
  ${colFlex()}
`;

const Title = styled.h3`
  margin: 0;
  font-size: 15px;
  font-weight: 700;
  color: ${Color.TEXT_STRONG};
`;

const Description = styled.p`
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  color: ${Color.TEXT_SUBTLE};
`;

const Screen = styled.div`
  width: 100%;
  padding: ${SCREEN_PADDING_PX}px;
  border: ${SCREEN_BORDER_PX}px solid ${Color.BORDER_GREY};
  border-radius: 20px;
  box-sizing: border-box;
  background: ${Color.WHITE};
  box-shadow: 0 12px 32px rgba(37, 40, 43, 0.08);
  ${colFlex()}
`;

const CategoryName = styled.div`
  overflow: hidden;
  padding-bottom: 12px;
  border-bottom: 1px solid ${Color.BORDER_GREY};
  font-size: 13px;
  font-weight: 700;
  color: ${Color.TEXT_STRONG};
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const Menu = styled.div`
  width: ${CUSTOMER_MENU_WIDTH_PX}px;
  zoom: ${MENU_ZOOM};
  pointer-events: none;
`;

interface PreviewComponent {
  name: string;
  quantity: number;
}

interface ProductCustomerPreviewProps {
  name: string;
  description: string;
  categoryName: string;
  imageUrl?: string;
  salePrice: number;
  discountPrice?: number;
  components?: PreviewComponent[];
}

function ProductCustomerPreview({ name, description, categoryName, imageUrl, salePrice, discountPrice = 0, components = [] }: ProductCustomerPreviewProps) {
  const product: Product = {
    ...defaultProductValue,
    name: name || '메뉴 이름',
    description: description || '메뉴 설명을 입력해주세요.',
    price: salePrice,
    discountPrice,
    imageUrl: imageUrl || defaultProductImage,
    components: components.filter((component) => component.name.trim()).map((component, index) => ({ ...component, displayOrder: index })),
  };

  return (
    <Container>
      <Heading>
        <Title>손님 메뉴에 이렇게 보여요</Title>
        <Description>입력한 내용이 주문 화면에 실시간으로 반영됩니다.</Description>
      </Heading>
      <Screen>
        <CategoryName>{categoryName || '기본메뉴'}</CategoryName>
        <Menu>
          <ProductCard key={product.imageUrl} product={product} quantity={0} />
        </Menu>
      </Screen>
    </Container>
  );
}

export default ProductCustomerPreview;
