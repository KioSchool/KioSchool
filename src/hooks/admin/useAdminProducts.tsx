import { useSetAtom } from 'jotai';
import { useNavigate } from 'react-router-dom';

import { getAdminProductsPath } from '@constants/routes';
import useApi from '@hooks/useApi';
import { adminCategoriesAtom, adminProductsAtom } from '@jotai/admin/atoms';
import { notifyActionFailure } from '@utils/actionFailure';
import { AdminProduct, ProductCategory, ProductStateType, ProductStatus, SetProductRequest } from '@@types/index';

function useAdminProducts(workspaceId: string | undefined | null) {
  const { adminApi } = useApi();
  const navigate = useNavigate();
  const setProducts = useSetAtom(adminProductsAtom);
  const setProductCategories = useSetAtom(adminCategoriesAtom);

  const fetchProducts = () => {
    return adminApi
      .get<AdminProduct[]>('/products', {
        params: {
          workspaceId: workspaceId,
        },
      })
      .then((res) => {
        setProducts(res.data);
      });
  };

  const fetchProduct = async (productId: number) => {
    const res = await adminApi.get<AdminProduct>('/product', {
      params: {
        productId,
      },
    });

    return res.data;
  };

  const createFormData = (parameter: ProductStateType | SetProductRequest, file: File | null) => {
    const data = new FormData();
    data.append('body', new Blob([JSON.stringify(parameter)], { type: 'application/json' }));
    if (file) data.append('file', new Blob([file], { type: 'image/jpeg' }));

    return data;
  };

  const addProduct = (product: ProductStateType, file: File) => {
    const data = createFormData(product, file);

    return adminApi.post<AdminProduct>('/product', data).catch((error) => {
      console.error('Failed to add product: ', error);
      throw error;
    });
  };

  const editProduct = (parameter: ProductStateType, file: File | null) => {
    const data = createFormData(parameter, file);

    return adminApi
      .put<AdminProduct>('/product', data)
      .then(() => {
        if (parameter.workspaceId) navigate(getAdminProductsPath(parameter.workspaceId));
        return true;
      })
      .catch((error) => {
        notifyActionFailure(error, '상품을 수정하지 못했습니다. 잠시 후 다시 시도해 주세요.');
        return false;
      });
  };

  const addSetProduct = (parameter: SetProductRequest, file: File | null) => {
    const data = createFormData(parameter, file);

    return adminApi.post<AdminProduct>('/product/set', data);
  };

  const editSetProduct = (parameter: SetProductRequest, file: File | null) => {
    const data = createFormData(parameter, file);

    return adminApi
      .put<AdminProduct>('/product/set', data)
      .then(() => true)
      .catch((error) => {
        notifyActionFailure(error, '세트 메뉴를 수정하지 못했습니다. 잠시 후 다시 시도해 주세요.');
        return false;
      });
  };

  const editProductStatus = (productId: number, status: ProductStatus) => {
    return adminApi
      .put<AdminProduct>('/product/status', {
        workspaceId,
        productId,
        status,
      })
      .then((response) => {
        return fetchProducts().then(() => response.data);
      })
      .catch((error) => {
        notifyActionFailure(error, '상품 판매 상태를 바꾸지 못했습니다. 잠시 후 다시 시도해 주세요.');
      });
  };

  const deleteProduct = (productId: number) =>
    adminApi
      .delete('/product', {
        params: {
          workspaceId: workspaceId,
          productId: productId,
        },
      })
      .then(() => {
        setProducts((prev) => prev.filter((item) => item.id !== productId));
        // 지운 세트가 다른 상품의 linkedSets에 남지 않게 다시 불러온다. 삭제는 끝났으므로 조회 실패를 삭제 실패로 알리지 않는다
        return fetchProducts().catch((error) => {
          console.error('Failed to fetch products after delete: ', error);
        });
      });

  const fetchCategories = () => {
    adminApi
      .get<ProductCategory[]>('/product-categories', {
        params: {
          workspaceId: workspaceId,
        },
      })
      .then((res) => {
        setProductCategories(res.data);
      })
      .catch((error) => {
        console.error('Failed to fetch products categories : ', error);
      });
  };

  const addCategory = (name: string) =>
    adminApi
      .post('/product-category', { name, workspaceId })
      .then(() => {
        fetchCategories();
        return true;
      })
      .catch((error) => {
        notifyActionFailure(error, '카테고리를 추가하지 못했습니다. 잠시 후 다시 시도해 주세요.');
        return false;
      });

  const reorderCategories = (productCategoryIds: number[]) => {
    return adminApi
      .post<ProductCategory[]>('/product-categories/sort', { workspaceId, productCategoryIds })
      .then((res) => {
        setProductCategories(res.data);
      })
      .catch((error) => {
        notifyActionFailure(error, '카테고리 순서를 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.');
        fetchCategories();
      });
  };

  const reorderProducts = (sorts: { categoryId: number | null; productIds: number[] }[]) => {
    return adminApi
      .put<AdminProduct[]>('/products/sort', { workspaceId, sorts })
      .then((res) => {
        setProducts(res.data);
      })
      .catch((error) => {
        notifyActionFailure(error, '상품 순서를 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.');
        fetchProducts();
      });
  };

  const deleteCategory = (productCategoryId: number) => {
    return adminApi.delete(`/product-category`, { params: { workspaceId, productCategoryId } }).then(() => fetchCategories());
  };

  return {
    fetchProducts,
    addProduct,
    fetchCategories,
    addCategory,
    deleteProduct,
    fetchProduct,
    editProduct,
    addSetProduct,
    editSetProduct,
    editProductStatus,
    reorderCategories,
    reorderProducts,
    deleteCategory,
  };
}

export default useAdminProducts;
