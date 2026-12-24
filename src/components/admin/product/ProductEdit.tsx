import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useSetAtom } from 'jotai';
import { externalSidebarAtom } from '@jotai/atoms';
import { AdminProduct, ProductStateType, ProductType, RIGHT_SIDEBAR_ACTION, SetProductRequest } from '@@types/index';
import useAdminProducts from '@hooks/admin/useAdminProducts';
import ProductForm from './ProductForm';
import SetProductForm from './set/SetProductForm';

interface ProductEditProps {
  productId: number;
  onClose?: () => void;
  onCancel?: () => void;
  onDirtyChange?: (isDirty: boolean) => void;
}

function ProductEdit({ productId, onClose, onCancel, onDirtyChange }: ProductEditProps) {
  const { workspaceId } = useParams<{ workspaceId: string }>();
  const setExternalSidebar = useSetAtom(externalSidebarAtom);
  const { fetchProduct, fetchCategories, editProduct, editSetProduct, fetchProducts } = useAdminProducts(workspaceId);

  const [initialData, setInitialData] = useState<AdminProduct | null>(null);

  useEffect(() => {
    fetchCategories();

    const loadProductData = async () => {
      if (!productId) return;
      const data = await fetchProduct(productId);
      setInitialData(data);
    };

    loadProductData();
  }, [productId]);

  const closeSidebar = () => {
    if (onClose) {
      onClose();
      return;
    }
    setExternalSidebar({ action: RIGHT_SIDEBAR_ACTION.CLOSE });
  };

  const handleCancel = onCancel ?? closeSidebar;

  const handleEditProduct = async (formData: ProductStateType, file: File | null) => {
    const submitData = { ...formData, workspaceId };
    const isEdited = await editProduct(submitData, file);
    if (!isEdited) return;

    await fetchProducts();
    alert('상품 정보가 수정되었습니다.');
    closeSidebar();
  };

  const handleEditSetProduct = async (request: SetProductRequest, file: File | null) => {
    const isEdited = await editSetProduct(request, file);
    if (!isEdited) return;

    await fetchProducts();
    alert('세트 메뉴 정보가 수정되었습니다.');
    closeSidebar();
  };

  if (!initialData) return null;

  if (initialData.type === ProductType.SET && workspaceId) {
    return (
      <SetProductForm
        mode="EDIT"
        workspaceId={workspaceId}
        initialValues={initialData}
        onSubmit={handleEditSetProduct}
        onCancel={handleCancel}
        onDirtyChange={onDirtyChange}
      />
    );
  }

  return (
    <ProductForm
      mode="EDIT"
      workspaceId={workspaceId}
      initialValues={initialData}
      onSubmit={handleEditProduct}
      onCancel={handleCancel}
      onDirtyChange={onDirtyChange}
    />
  );
}

export default ProductEdit;
