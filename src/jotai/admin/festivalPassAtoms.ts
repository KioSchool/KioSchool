import { atomWithStorage } from 'jotai/utils';
import type { PrepTaskType } from '@@types/festivalPass';

/** 주점마다 "그대로 둘게요"를 누른 할 일 */
export const festivalPassDismissedTasksAtom = atomWithStorage<Record<string, PrepTaskType[]>>('festivalPassDismissedTasks', {}, undefined, {
  getOnInit: true,
});

/** 주문 통계 한 줄 배너를 닫거나 누른 기록. 주점마다 배너가 알린 날짜를 적는다 */
export const festivalPassBannerClosedAtom = atomWithStorage<Record<string, string>>('festivalPassBannerClosed', {}, undefined, { getOnInit: true });
