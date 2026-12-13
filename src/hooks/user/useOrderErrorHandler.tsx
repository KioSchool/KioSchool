import { useSetAtom } from 'jotai';
import { API_ERROR_CODES } from '@constants/errorCodes';
import { userOrderBasketAtom } from '@jotai/user/atoms';
import { getApiErrorMessage, isApiErrorCode } from '@utils/apiError';

// 주문 대상이 사라진 경우. 장바구니를 비우고 주문 화면으로 되돌린다.
const MISSING_ORDER_TARGET_CODES = [API_ERROR_CODES.NOT_FOUND_PRODUCT, API_ERROR_CODES.WORKSPACE_NOT_FOUND, API_ERROR_CODES.WORKSPACE_TABLE_NOT_FOUND] as const;

// 주문을 받을 수 없는 상태. 안내만 하고 화면은 유지한다.
const UNORDERABLE_STATE_CODES = [API_ERROR_CODES.NO_ORDER_SESSION, API_ERROR_CODES.ORDER_SESSION_ALREADY_EXIST, API_ERROR_CODES.TABLE_HASH_IS_NULL] as const;

function useOrderErrorHandler() {
  const setOrderBasket = useSetAtom(userOrderBasketAtom);

  return (error: unknown) => {
    if (isApiErrorCode(error, API_ERROR_CODES.NOT_SELLABLE_PRODUCT)) {
      alert('품절된 상품이 있습니다. 주문 화면으로 돌아갑니다.');
      setOrderBasket([]);
      return;
    }

    if (isApiErrorCode(error, ...MISSING_ORDER_TARGET_CODES)) {
      alert(getApiErrorMessage(error, '주문 대상을 찾을 수 없습니다. 주문 화면으로 돌아갑니다.'));
      setOrderBasket([]);
      return;
    }

    if (isApiErrorCode(error, ...UNORDERABLE_STATE_CODES)) {
      alert(getApiErrorMessage(error, '알 수 없는 오류가 발생했습니다.'));
    }
  };
}

export default useOrderErrorHandler;
