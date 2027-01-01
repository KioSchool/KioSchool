import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAtomValue, useSetAtom } from 'jotai';
import { adminWorkspaceAtom } from '@jotai/admin/atoms';
import { externalSidebarAtom } from '@jotai/atoms';
import { ProductStateType, ProductType, RIGHT_SIDEBAR_ACTION, SetProductRequest } from '@@types/index';
import useAdminProducts from '@hooks/admin/useAdminProducts';
import useOnboardingProgress from '@hooks/admin/useOnboardingProgress';
import { getAdminWorkspacePath } from '@constants/routes';
import { notifyActionFailure } from '@utils/actionFailure';
import { isOnboardingActive } from '@utils/onboarding';
import ProductForm from './ProductForm';
import SetProductForm from './set/SetProductForm';

interface ProductAddProps {
  productType?: ProductType;
  onClose?: () => void;
  onCancel?: () => void;
  onDirtyChange?: (isDirty: boolean) => void;
}

function ProductAdd({ productType = ProductType.SINGLE, onClose, onCancel, onDirtyChange }: ProductAddProps) {
  const { workspaceId } = useParams<{ workspaceId: string }>();
  const setExternalSidebar = useSetAtom(externalSidebarAtom);
  const workspace = useAtomValue(adminWorkspaceAtom);
  const { progress } = useOnboardingProgress();
  const navigate = useNavigate();
  const { addProduct, addSetProduct, fetchCategories, fetchProducts } = useAdminProducts(workspaceId);

  useEffect(() => {
    fetchCategories();
  }, []);

  const closeSidebar = () => {
    if (onClose) {
      onClose();
      return;
    }
    setExternalSidebar({ action: RIGHT_SIDEBAR_ACTION.CLOSE });
  };

  const handleCancel = onCancel ?? closeSidebar;

  const handleAddProduct = (formData: ProductStateType, file: File | null) => {
    if (!file) {
      alert('상품 이미지를 등록해주세요.');
      return Promise.resolve();
    }

    const submitData = { ...formData, workspaceId };
    const shouldRedirectToOnboarding = isOnboardingActive(workspace, progress) && Boolean(workspaceId);

    return addProduct(submitData, file)
      .then(() => fetchProducts())
      .then(() => {
        alert('상품이 추가되었습니다.');
        closeSidebar();

        if (shouldRedirectToOnboarding) {
          navigate(getAdminWorkspacePath(Number(workspaceId)));
        }
      })
      .catch((error) => {
        notifyActionFailure(error, '상품을 추가하지 못했습니다. 잠시 후 다시 시도해 주세요.');
      });
  };

  const handleAddSetProduct = (request: SetProductRequest, file: File | null) => {
    return addSetProduct(request, file)
      .then(() => fetchProducts())
      .then(() => {
        alert('세트 메뉴가 추가되었습니다.');
        closeSidebar();
      })
      .catch((error) => {
        notifyActionFailure(error, '세트 메뉴를 추가하지 못했습니다. 잠시 후 다시 시도해 주세요.');
      });
  };

  if (productType === ProductType.SET && workspaceId) {
    return <SetProductForm mode="ADD" workspaceId={workspaceId} onSubmit={handleAddSetProduct} onCancel={handleCancel} onDirtyChange={onDirtyChange} />;
  }

  return <ProductForm mode="ADD" workspaceId={workspaceId} onSubmit={handleAddProduct} onCancel={handleCancel} onDirtyChange={onDirtyChange} />;
}

export default ProductAdd;
