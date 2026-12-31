import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import { DownloadTarget, fetchFile, saveFile } from '@utils/downloadFile';

const READY_MESSAGE = '저장할 준비가 됐어요. 한 번 더 눌러 주세요.';
const FAILURE_MESSAGE = '저장하지 못했어요. 잠시 후 다시 시도해 주세요.';

async function shareOrSaveFile(file: File) {
  if (!navigator.canShare?.({ files: [file] })) {
    saveFile(file);
    return;
  }

  try {
    await navigator.share({ files: [file] });
  } catch (error) {
    const { name } = error as Error;
    if (name === 'AbortError') return;
    // 누른 뒤 파일을 오래 받으면 브라우저가 공유 창을 열어 주지 않는다
    if (name !== 'NotAllowedError') throw error;
    toast.info(READY_MESSAGE, { toastId: READY_MESSAGE });
  }
}

/** 보고 있는 파일을 미리 받아 두었다가, 누르면 휴대폰의 공유 창을 연다. 공유 창이 없으면 파일로 저장한다 */
function useFileShare({ url, fileName }: DownloadTarget) {
  const [isSharing, setIsSharing] = useState(false);
  const filesRef = useRef(new Map<string, Promise<File>>());

  const getFile = useCallback(() => {
    const cached = filesRef.current.get(url);
    if (cached) return cached;

    const request = fetchFile({ url, fileName }).catch((error) => {
      filesRef.current.delete(url);
      throw error;
    });
    filesRef.current.set(url, request);
    return request;
  }, [url, fileName]);

  useEffect(() => {
    getFile().catch((error) => console.error('Failed to prepare file to share:', error));
  }, [getFile]);

  const shareFile = async () => {
    setIsSharing(true);
    try {
      await shareOrSaveFile(await getFile());
    } catch (error) {
      console.error('Failed to share file:', error);
      toast.error(FAILURE_MESSAGE, { toastId: FAILURE_MESSAGE });
    } finally {
      setIsSharing(false);
    }
  };

  return { isSharing, shareFile };
}

export default useFileShare;
