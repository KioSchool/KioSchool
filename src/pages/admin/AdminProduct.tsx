import { DndContext, DragOverlay } from '@dnd-kit/core';
import { useEffect, useRef, useState } from 'react';
import styled from '@emotion/styled';
import { useParams, useSearchParams } from 'react-router-dom';

import ProductAdd from '@components/admin/product/ProductAdd';
import ProductCard from '@components/admin/product/ProductCard';
import ProductDroppableContainer from '@components/admin/product/ProductDroppableContainer';
import ProductEdit from '@components/admin/product/ProductEdit';
import ProductEditorModal from '@components/admin/product/ProductEditorModal';
import ProductListPreview from '@components/admin/product/ProductListPreview';
import { ONBOARDING_STEP } from '@components/admin/workspace/onboarding/onboardingData';
import OnboardingStepHint from '@components/admin/workspace/onboarding/OnboardingStepHint';
import NewCommonButton from '@components/common/button/NewCommonButton';
import AppContainer from '@components/common/container/AppContainer';
import { API_ERROR_CODES } from '@constants/errorCodes';
import { PRODUCT_EDITOR_PARAM, PRODUCT_EDITOR_VALUE } from '@constants/routes';
import useAdminProductDnd from '@hooks/admin/useAdminProductDnd';
import useAdminProducts from '@hooks/admin/useAdminProducts';
import useConfirm from '@hooks/useConfirm';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { tabletMediaQuery } from '@styles/globalStyles';
import { ProductStatus, ProductType } from '@@types/index';
import { notifyActionFailure } from '@utils/actionFailure';
import { getApiErrorDetails, isApiErrorCode } from '@utils/apiError';

const Container = styled.div`
  width: 100%;
  color: ${Color.TEXT_DEFAULT};
  gap: 10px;
  ${colFlex({ align: 'center' })}
`;

const ProductAddButtonContainer = styled.div`
  width: 95%;
  padding-bottom: 24px;
  ${rowFlex({ justify: 'space-between', align: 'end' })}
`;

const AddButtonGroup = styled.div`
  gap: 8px;
  ${rowFlex({ align: 'center' })}
`;

const ContentLayout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 340px;
  width: 95%;
  gap: 24px;
  align-items: start;

  ${tabletMediaQuery} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const CategoryList = styled.div`
  min-width: 0;
  gap: 14px;
  ${colFlex()}
`;

const PreviewColumn = styled.div`
  position: sticky;
  top: 24px;

  ${tabletMediaQuery} {
    position: static;
  }
`;

const DragHintText = styled.div`
  font-size: 14px;
  color: #8e9599;
  gap: 6px;
  ${rowFlex({ align: 'center' })}

  &::before {
    content: '';
    display: inline-block;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: ${Color.KIO_ORANGE};
  }
`;

type ProductEditorState = { mode: 'ADD'; productType: ProductType } | { mode: 'EDIT'; productId: number; productType: ProductType } | null;

/** 다른 화면의 "세트 메뉴 만들기" 같은 버튼이 주소로 추가 창을 연다 */
function getRequestedEditor(raw: string | null): ProductEditorState {
  if (raw === PRODUCT_EDITOR_VALUE.SET) return { mode: 'ADD', productType: ProductType.SET };
  if (raw === PRODUCT_EDITOR_VALUE.SINGLE) return { mode: 'ADD', productType: ProductType.SINGLE };
  return null;
}

function AdminProduct() {
  const { workspaceId } = useParams<{ workspaceId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [editorState, setEditorState] = useState<ProductEditorState>(() => getRequestedEditor(searchParams.get(PRODUCT_EDITOR_PARAM)));
  const isEditorDirtyRef = useRef(false);
  const isConfirmingCloseRef = useRef(false);

  const { fetchProducts, fetchCategories, deleteProduct, editProductStatus } = useAdminProducts(workspaceId);
  const { products, categories, activeProduct, sensors, collisionDetection, handleDragStart, handleDragOver, handleDragEnd } = useAdminProductDnd(workspaceId);

  const { ConfirmModal, confirm } = useConfirm({
    title: `해당 상품을 삭제하시겠습니까?`,
    description: '확인 후 되돌릴 수 없습니다.',
    okText: '삭제하기',
    cancelText: '취소',
  });

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  useEffect(() => {
    if (!searchParams.has(PRODUCT_EDITOR_PARAM)) return;
    // 창을 닫고 새로고침했을 때 다시 열리지 않게 한다
    setSearchParams(
      (prev) => {
        prev.delete(PRODUCT_EDITOR_PARAM);
        return prev;
      },
      { replace: true },
    );
  }, []);

  const handleOpenAddProduct = (productType: ProductType) => {
    setEditorState({ mode: 'ADD', productType });
  };

  const handleCloseEditor = () => {
    isEditorDirtyRef.current = false;
    setEditorState(null);
  };

  const handleEditorDirtyChange = (isDirty: boolean) => {
    isEditorDirtyRef.current = isDirty;
  };

  const handleRequestCloseEditor = async () => {
    if (isConfirmingCloseRef.current) return;
    if (!isEditorDirtyRef.current) {
      handleCloseEditor();
      return;
    }

    isConfirmingCloseRef.current = true;
    const isConfirmed = await confirm({
      title: '편집 나가기',
      description: '저장하지 않은 변경이 있습니다. 나가시겠습니까?',
      okText: '저장 안 하고 나가기',
      cancelText: '계속 편집',
    });
    isConfirmingCloseRef.current = false;
    if (isConfirmed) handleCloseEditor();
  };

  const handleDeleteProduct = async (productId: number) => {
    const product = products.find((item) => item.id === productId);
    if (!product) return;

    if (product.linkedSets.length > 0) {
      await confirm({
        title: '연결된 세트가 있어 삭제할 수 없습니다.',
        description: `${product.linkedSets.map((linkedSet) => linkedSet.name).join(', ')}에서 연결 상품으로 사용하고 있습니다.`,
        okText: '확인',
        cancelText: undefined,
      });
      return;
    }

    const userInput = await confirm({
      title: `${product.name} 메뉴를 삭제하시겠습니까?`,
      description: '삭제한 메뉴는 되돌릴 수 없습니다.',
      okText: '삭제하기',
      cancelText: '취소',
    });
    if (!userInput) return;

    try {
      await deleteProduct(productId);
      alert('상품이 삭제되었습니다.');
      handleCloseEditor();
    } catch (error) {
      if (isApiErrorCode(error, API_ERROR_CODES.PRODUCT_USED_AS_SET_CONDITION)) {
        const linkedSets = getApiErrorDetails(error)?.linkedSets ?? [];
        const linkedSetNames = linkedSets.map((linkedSet) => linkedSet.name).join(', ');
        await confirm({
          title: '연결된 세트가 있어 삭제할 수 없습니다.',
          description: linkedSetNames ? `${linkedSetNames}에서 연결 상품으로 사용하고 있습니다.` : '연결된 세트의 제공 구성을 먼저 변경해주세요.',
          okText: '확인',
          cancelText: undefined,
        });
        return;
      }

      notifyActionFailure(error, '상품을 삭제하지 못했습니다. 잠시 후 다시 시도해 주세요.');
    }
  };

  const handleChangeProductStatus = async (productId: number, newStatus: ProductStatus) => {
    const product = products.find((item) => item.id === productId);
    if (!product || newStatus === product.status) return;

    const affectedSets = product.linkedSets.filter((linkedSet) => linkedSet.effectiveStatus === ProductStatus.SELLING);
    if (newStatus === ProductStatus.SOLD_OUT && affectedSets.length > 0) {
      const userConfirmed = await confirm({
        title: `${product.name} 품절 시 세트 ${affectedSets.length}개도 품절됩니다.`,
        description: `${affectedSets
          .map((linkedSet) => linkedSet.name)
          .join(', ')}\n메뉴를 다시 판매하면 다른 조건이 충족된 세트는 자동으로 판매 상태가 복구됩니다.`,
        okText: '품절 처리',
        cancelText: '취소',
      });
      if (!userConfirmed) return;
    }

    await editProductStatus(productId, newStatus);
  };

  const handleOpenEditProduct = (productId: number) => {
    const product = products.find((item) => item.id === productId);
    if (!product) return;
    setEditorState({ mode: 'EDIT', productId, productType: product.type });
  };

  const isSetEditor = editorState?.productType === ProductType.SET;
  const editorTitle = editorState?.mode === 'EDIT' ? `${isSetEditor ? '세트 메뉴' : '일반 메뉴'} 수정` : `${isSetEditor ? '세트 메뉴' : '일반 메뉴'} 추가`;

  return (
    <AppContainer useFlex={colFlex({ justify: 'start', align: 'center' })}>
      <Container>
        <OnboardingStepHint step={ONBOARDING_STEP.MENU} width="95%" />
        <ProductAddButtonContainer>
          <DragHintText>상품 카드를 드래그하여 순서를 변경하거나 카테고리를 변경할 수 있습니다.</DragHintText>
          <AddButtonGroup>
            <NewCommonButton size="sm" color="blue_gray" onClick={() => handleOpenAddProduct(ProductType.SINGLE)}>
              일반 메뉴 추가
            </NewCommonButton>
            <NewCommonButton size="sm" onClick={() => handleOpenAddProduct(ProductType.SET)}>
              세트 메뉴 추가
            </NewCommonButton>
          </AddButtonGroup>
        </ProductAddButtonContainer>

        <DndContext
          sensors={sensors}
          collisionDetection={collisionDetection}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <ContentLayout>
            <CategoryList>
              {categories.map((category) => (
                <ProductDroppableContainer
                  key={category.id || 'default'}
                  categoryId={category.id}
                  categoryName={category.name}
                  products={products.filter((product) => (product.productCategory?.id || null) === category.id)}
                  onProductStatusChange={handleChangeProductStatus}
                  onProductEdit={handleOpenEditProduct}
                  onProductDelete={handleDeleteProduct}
                />
              ))}
            </CategoryList>
            <PreviewColumn>
              <ProductListPreview products={products} />
            </PreviewColumn>
          </ContentLayout>

          <DragOverlay>{activeProduct ? <ProductCard product={activeProduct} /> : null}</DragOverlay>
        </DndContext>

        {editorState && (
          <ProductEditorModal title={editorTitle} onClose={handleRequestCloseEditor}>
            {editorState.mode === 'ADD' ? (
              <ProductAdd
                productType={editorState.productType}
                onClose={handleCloseEditor}
                onCancel={handleRequestCloseEditor}
                onDirtyChange={handleEditorDirtyChange}
              />
            ) : (
              <ProductEdit
                productId={editorState.productId}
                onClose={handleCloseEditor}
                onCancel={handleRequestCloseEditor}
                onDirtyChange={handleEditorDirtyChange}
              />
            )}
          </ProductEditorModal>
        )}
        <ConfirmModal />
      </Container>
    </AppContainer>
  );
}

export default AdminProduct;
