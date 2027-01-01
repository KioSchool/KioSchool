import { atomWithStorage } from 'jotai/utils';
import type { PrepTaskType } from '@@types/festivalPass';

/** 주점마다 "그대로 둘게요"를 누른 할 일 */
export const festivalPassDismissedTasksAtom = atomWithStorage<Record<string, PrepTaskType[]>>('festivalPassDismissedTasks', {}, undefined, {
  getOnInit: true,
});

/** 주문 통계 한 줄 배너를 닫거나 누른 기록. 주점마다 배너가 알린 날짜를 적는다 */
export const festivalPassBannerClosedAtom = atomWithStorage<Record<string, string>>('festivalPassBannerClosed', {}, undefined, { getOnInit: true });

/** 동영상을 한 번 본 RECAP의 공유 토큰. 본 뒤에는 저장 화면부터 연다 */
export const festivalPassSeenRecapsAtom = atomWithStorage<string[]>('festivalPassSeenRecaps', [], undefined, { getOnInit: true });

/** "전 그림 그대로 두기"를 누른 새 그림의 주소. 서버에서는 아직 안 고른 것과 구분되지 않는다 */
export const festivalPassDeclinedPostersAtom = atomWithStorage<string[]>('festivalPassDeclinedPosters', [], undefined, { getOnInit: true });
