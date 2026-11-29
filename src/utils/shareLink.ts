export type ShareLinkResult = 'shared' | 'copied' | 'cancelled' | 'failed';

interface ShareLinkData {
  title: string;
  text: string;
  url: string;
}

/** 폰 공유 창(카톡·문자 등)을 열고, 공유 창이 없는 브라우저에서는 링크를 복사한다 */
export async function shareOrCopyLink(data: ShareLinkData): Promise<ShareLinkResult> {
  if (navigator.share) {
    try {
      await navigator.share(data);
      return 'shared';
    } catch (error) {
      if ((error as Error).name === 'AbortError') return 'cancelled';
    }
  }
  try {
    await navigator.clipboard.writeText(data.url);
    return 'copied';
  } catch {
    return 'failed';
  }
}
