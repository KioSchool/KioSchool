import { useState } from 'react';
import { toast } from 'react-toastify';
import { DownloadTarget, fetchFile, saveFile } from '@utils/downloadFile';

const FAILURE_MESSAGE = '저장하지 못했습니다. 잠시 후 다시 시도해 주세요.';

function useFileDownload() {
  const [isDownloading, setIsDownloading] = useState(false);

  const download = async (targets: DownloadTarget[]) => {
    setIsDownloading(true);
    try {
      const files = await Promise.all(targets.map(fetchFile));
      files.forEach(saveFile);
    } catch (error) {
      console.error('Failed to download files:', error);
      toast.error(FAILURE_MESSAGE, { toastId: FAILURE_MESSAGE });
    } finally {
      setIsDownloading(false);
    }
  };

  return { isDownloading, download };
}

export default useFileDownload;
