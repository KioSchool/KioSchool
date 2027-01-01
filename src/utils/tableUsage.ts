import type { TableUsage } from '@@types/festivalPass';
import { addHalfHour } from './festivalPassTime';

const BUSY_RATIO = 0.75;
const FULL_MINUTES_THRESHOLD = 30;

/** 테이블이 모두 차 있던 시간이 30분을 넘으면 테이블을 더 놓도록 권한다 */
export const wasFull = (usage: TableUsage): boolean => (usage.full.minutes ?? 0) >= FULL_MINUTES_THRESHOLD;

export interface TimeRange {
  from: string;
  until: string;
}

interface UsageRanges {
  // 가장 많이 쓴 시간
  peak: TimeRange;
  // 가장 많이 쓴 때의 75% 넘게 쓴 시간
  busy: TimeRange;
}

/** 서버의 peakFrom과 peakUntil은 붐빈 칸의 처음과 끝이라 사이에 한산한 칸이 낄 수 있다. 가장 많이 쓴 칸에서 앞뒤로 이어지는 칸만 센다 */
export function getUsageRanges({ slots, maxUsedTables }: TableUsage): UsageRanges | null {
  const isPeak = ({ usedTables }: TableUsage['slots'][number]) => usedTables === maxUsedTables;
  const peakIndex = slots.findIndex(isPeak);
  if (peakIndex < 0) return null;

  const isBusy = (index: number) => index >= 0 && index < slots.length && slots[index].usedTables >= maxUsedTables * BUSY_RATIO;
  let from = peakIndex;
  let until = peakIndex;
  while (isBusy(from - 1)) from -= 1;
  while (isBusy(until + 1)) until += 1;

  const peakOffset = slots
    .slice(peakIndex, until + 1)
    .map(isPeak)
    .lastIndexOf(true);
  const toRange = (fromIndex: number, untilIndex: number): TimeRange => ({
    from: slots[fromIndex].startAt,
    until: addHalfHour(slots[untilIndex].startAt),
  });

  return { peak: toRange(peakIndex, peakIndex + peakOffset), busy: toRange(from, until) };
}
