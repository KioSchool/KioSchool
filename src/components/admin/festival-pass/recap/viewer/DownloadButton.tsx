import { RiDownload2Line } from '@remixicon/react';
import useFileDownload from '@hooks/common/useFileDownload';
import type { DownloadTarget } from '@utils/downloadFile';
import ViewerButton from './ViewerButton';

interface DownloadButtonProps extends Pick<React.ComponentProps<typeof ViewerButton>, 'width' | 'height' | 'font' | 'variant' | 'children' | 'aria-label'> {
  targets: DownloadTarget[];
}

function DownloadButton({ targets, ...props }: DownloadButtonProps) {
  const { isDownloading, download } = useFileDownload();

  return <ViewerButton icon={<RiDownload2Line size={18} />} isLoading={isDownloading} onClick={() => download(targets)} {...props} />;
}

export default DownloadButton;
