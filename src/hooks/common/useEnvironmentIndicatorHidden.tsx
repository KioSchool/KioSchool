import { useState } from 'react';

const HIDDEN_STORAGE_KEY = 'environmentIndicatorHidden';
const HIDDEN_VALUE = 'true';

function readIsHidden(): boolean {
  try {
    return sessionStorage.getItem(HIDDEN_STORAGE_KEY) === HIDDEN_VALUE;
  } catch {
    return false;
  }
}

function useEnvironmentIndicatorHidden() {
  const [isHidden, setIsHidden] = useState(readIsHidden);

  const hide = () => {
    setIsHidden(true);

    try {
      sessionStorage.setItem(HIDDEN_STORAGE_KEY, HIDDEN_VALUE);
    } catch {
      // 저장이 막힌 브라우저에서는 새로고침 전까지만 숨긴다
    }
  };

  return { isHidden, hide };
}

export default useEnvironmentIndicatorHidden;
