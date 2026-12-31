import type { SoldOutItem, TimeSlotQuantity } from '@@types/festivalPass';
import { addHalfHour, isBeforeDateTime } from './festivalPassTime';

export interface ShortageItem extends SoldOutItem {
  shortageQuantity: number;
  missedRevenue: number;
}

const isShortageItem = (item: SoldOutItem): item is ShortageItem => !!item.shortageQuantity && item.missedRevenue !== null;

/** 놓친 금액이 가장 큰 품절 메뉴 */
export const findTopShortage = (items: SoldOutItem[]): ShortageItem | undefined =>
  items.filter(isShortageItem).sort((a, b) => b.missedRevenue - a.missedRevenue)[0];

export interface SalesSlot {
  startAt: string;
  soldQuantity: number;
  missedQuantity: number;
}

/** 판 개수와 품절로 못 판 개수를 30분 칸으로 합친다. 첫 판매부터 마지막 칸까지 빈칸 없이 채운다 */
export function mergeSalesSlots(soldSlots: TimeSlotQuantity[], missedSlots: TimeSlotQuantity[]): SalesSlot[] {
  const startTimes = [...soldSlots, ...missedSlots].map(({ startAt }) => startAt).sort();
  if (startTimes.length === 0) return [];

  const lastStart = startTimes[startTimes.length - 1];
  const slots: SalesSlot[] = [];
  for (let startAt = startTimes[0]; !isBeforeDateTime(lastStart, startAt); startAt = addHalfHour(startAt)) {
    const findQuantity = (values: TimeSlotQuantity[]) => values.find((slot) => slot.startAt === startAt)?.quantity ?? 0;
    slots.push({ startAt, soldQuantity: findQuantity(soldSlots), missedQuantity: findQuantity(missedSlots) });
  }
  return slots;
}

export interface BusiestHour {
  startIndex: number;
  quantity: number;
}

/** 붙어 있는 두 칸(1시간)에 가장 많이 판 때 */
export function findBusiestHour(slots: SalesSlot[]): BusiestHour | null {
  if (slots.length < 2) return null;

  return slots.slice(0, -1).reduce<BusiestHour>(
    (busiest, slot, index) => {
      const quantity = slot.soldQuantity + slots[index + 1].soldQuantity;
      return quantity > busiest.quantity ? { startIndex: index, quantity } : busiest;
    },
    { startIndex: 0, quantity: 0 },
  );
}
