import styled from '@emotion/styled';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Product, ProductStatus } from '@@types/index';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { Color } from '@resources/colors';
import ProductSortableItem from './ProductSortableItem';

const Container = styled.div`
  box-sizing: border-box;
  width: 100%;
  padding: 22px 26px 26px;
  gap: 16px;
  border: 1px solid ${Color.BORDER_GREY};
  border-radius: 16px;
  background: ${Color.WHITE};
  box-shadow: 0 4px 20px 0 rgba(92, 92, 92, 0.05) outset;
  ${colFlex({ justify: 'center' })};
`;

const CategoryTitle = styled.div`
  font-size: 20px;
  font-weight: 700;
  width: 100%;
`;

const ProductCardsContainer = styled.div<{ isOver: boolean }>`
  gap: 10px;
  width: 100%;
  min-height: 142px;
  background-color: ${({ isOver }) => (isOver ? 'rgba(0, 0, 0, 0.02)' : 'transparent')};
  transition: background-color 0.2s ease;
  border-radius: 16px;
  ${colFlex({ justify: 'start' })};
`;

const EmptyContainer = styled.div`
  width: 100%;
  height: 142px;
  ${rowFlex({ justify: 'center', align: 'center' })};
`;

interface CategoryDroppableContainerProps {
  categoryId: number | null;
  categoryName: string;
  products: Product[];
  onProductStatusChange: (productId: number, status: ProductStatus) => void;
  onProductEdit: (productId: number) => void;
  onProductDelete: (productId: number) => void;
}

function ProductDroppableContainer({
  categoryId,
  categoryName,
  products,
  onProductStatusChange,
  onProductEdit,
  onProductDelete,
}: CategoryDroppableContainerProps) {
  const droppableId = `category-${categoryId === null ? 'default' : categoryId}`;

  const { setNodeRef, isOver } = useDroppable({
    id: droppableId,
    data: {
      type: 'Category',
      categoryId,
    },
  });

  return (
    <Container className="products-container">
      <CategoryTitle>{categoryName}</CategoryTitle>

      <SortableContext id={droppableId} items={products.map((p) => `product-${p.id}`)} strategy={verticalListSortingStrategy}>
        <ProductCardsContainer ref={setNodeRef} isOver={isOver} className="product-cards-container">
          {products.map((product) => (
            <ProductSortableItem
              key={product.id}
              product={product}
              onStatusChange={(status) => onProductStatusChange(product.id, status)}
              onEdit={() => onProductEdit(product.id)}
              onDelete={() => onProductDelete(product.id)}
            />
          ))}
          {products.length === 0 && <EmptyContainer className="product-empty-container">등록된 상품이 없습니다.</EmptyContainer>}
        </ProductCardsContainer>
      </SortableContext>
    </Container>
  );
}

export default ProductDroppableContainer;
