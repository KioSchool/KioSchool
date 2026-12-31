export interface DownloadTarget {
  url: string;
  fileName: string;
}

export async function fetchFile({ url, fileName }: DownloadTarget): Promise<File> {
  // 화면에 띄우느라 CORS 없이 받아 둔 캐시를 다시 쓰면 S3 파일은 읽지 못한다
  const response = await fetch(url, { cache: 'no-store' });
  if (!response.ok) throw new Error(`Failed to fetch file: ${response.status} ${url}`);

  const blob = await response.blob();
  return new File([blob], fileName, { type: blob.type });
}

export function saveFile(file: File): void {
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = file.name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
