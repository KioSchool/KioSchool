import type { RecapPoster } from '@@types/festivalPass';
import type { DownloadTarget } from './downloadFile';

const POSTER_COUNT_WORDS = ['한', '두', '세', '네', '다섯', '여섯'];

/** 여섯 장. 그리지 못한 그림체는 빠져서 여섯 장이 안 될 수 있다 */
export const formatPosterCount = (count: number): string => `${POSTER_COUNT_WORDS[count - 1] ?? count} 장`;

export function getPosterUrl({ selected, originalUrl, redrawnUrl }: RecapPoster): string {
  return selected === 'REDRAWN' && redrawnUrl ? redrawnUrl : originalUrl;
}

const getExtension = (url: string): string => new URL(url, window.location.origin).pathname.split('.').pop() ?? '';

const toDownloadTarget = (displayName: string, label: string, url: string): DownloadTarget => ({
  url,
  fileName: `${displayName} ${label}.${getExtension(url)}`,
});

export const getVideoDownload = (displayName: string, url: string): DownloadTarget => toDownloadTarget(displayName, '축제 RECAP', url);

export const getPosterDownload = (displayName: string, kind: string, url: string): DownloadTarget => toDownloadTarget(displayName, `감사 포스터 ${kind}`, url);

export const getNicknameCardDownload = (displayName: string, url: string): DownloadTarget => toDownloadTarget(displayName, '별명 카드', url);
