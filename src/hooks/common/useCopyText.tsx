import { toast } from 'react-toastify';

function useCopyText() {
  const copyText = (text: string, successMessage: string) =>
    navigator.clipboard
      .writeText(text)
      .then(() => {
        toast.success(successMessage, { toastId: successMessage });
      })
      .catch((error) => {
        console.error('Failed to copy text:', error);
        toast.error('복사하지 못했습니다. 직접 선택해서 복사해 주세요.');
      });

  return { copyText };
}

export default useCopyText;
