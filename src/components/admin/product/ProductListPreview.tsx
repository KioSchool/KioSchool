import styled from '@emotion/styled';
import { useAtomValue } from 'jotai';
import PreviewCategoryBadges from '@components/admin/workspace/preview/PreviewCategoryBadges';
import PreviewProductList from '@components/admin/workspace/preview/PreviewProductList';
import PreviewWorkspaceHeader from '@components/admin/workspace/preview/PreviewWorkspaceHeader';
import PreviewWorkspaceImage from '@components/admin/workspace/preview/PreviewWorkspaceImage';
import {
  PREVIEW_DEVICE_BORDER_PX,
  PREVIEW_DEVICE_HEIGHT_PX,
  PREVIEW_DEVICE_WIDTH_PX,
  PREVIEW_SCREEN_ZOOM,
} from '@components/admin/workspace/preview/workspacePreviewData';
import WorkspaceNotice from '@components/user/order/WorkspaceNotice';
import { CUSTOMER_SCREEN_WIDTH_PX } from '@constants/layout';
import { adminCategoriesAtom, adminWorkspaceAtom } from '@jotai/admin/atoms';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { AdminProduct, ProductStatus } from '@@types/index';
import { toCustomerProduct } from '@utils/setProduct';

const Container = styled.aside`
  width: ${PREVIEW_DEVICE_WIDTH_PX}px;
  gap: 14px;
  ${colFlex()}
`;

const Heading = styled.div`
  gap: 3px;
  ${colFlex()}
`;

const Title = styled.h3`
  margin: 0;
  font-size: 16px;
  color: ${Color.TEXT_STRONG};
`;

const Description = styled.p`
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  color: ${Color.TEXT_SUBTLE};
`;

const Device = styled.div`
  overflow: hidden;
  width: 100%;
  height: ${PREVIEW_DEVICE_HEIGHT_PX}px;
  border: ${PREVIEW_DEVICE_BORDER_PX}px solid ${Color.BORDER_GREY};
  border-radius: 24px;
  box-sizing: border-box;
  background: ${Color.WHITE};
  box-shadow: 0 12px 32px rgba(37, 40, 43, 0.1);
`;

const ScrollArea = styled.div`
  width: 100%;
  height: 100%;
  overflow-y: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

const CustomerScreen = styled.div`
  width: ${CUSTOMER_SCREEN_WIDTH_PX}px;
  zoom: ${PREVIEW_SCREEN_ZOOM};
  background: ${Color.WHITE};
  ${colFlex({ align: 'center' })}
`;

const Empty = styled.div`
  min-height: 180px;
  padding: 20px;
  box-sizing: border-box;
  font-size: 14px;
  color: ${Color.TEXT_SUBTLE};
  text-align: center;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

interface ProductListPreviewProps {
  products: AdminProduct[];
}

function ProductListPreview({ products }: ProductListPreviewProps) {
  const workspace = useAtomValue(adminWorkspaceAtom);
  const categories = useAtomValue(adminCategoriesAtom);
  const customerProducts = products.map(toCustomerProduct);
  const hasVisibleProduct = customerProducts.some((product) => product.status !== ProductStatus.HIDDEN);

  return (
    <Container>
      <Heading>
        <Title>손님 주문 화면 미리보기</Title>
        <Description>실제 주문 화면과 같은 순서와 판매 상태로 보여요.</Description>
      </Heading>
      <Device>
        <ScrollArea>
          <CustomerScreen>
            <PreviewWorkspaceImage images={workspace.images} activeIndex={0} highlighted={false} />
            <PreviewWorkspaceHeader name={workspace.name} description={workspace.description} isNameFocused={false} isDescriptionFocused={false} />
            <PreviewCategoryBadges categories={categories} products={customerProducts} />
            {workspace.notice && <WorkspaceNotice notice={workspace.notice} />}
            <PreviewProductList categories={categories} products={customerProducts} />
            {!hasVisibleProduct && <Empty>현재 손님에게 표시할 상품이 없습니다.</Empty>}
          </CustomerScreen>
        </ScrollArea>
      </Device>
    </Container>
  );
}

export default ProductListPreview;
