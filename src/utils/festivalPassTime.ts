import { addDays, addMinutes, differenceInCalendarDays, differenceInMinutes, format, isBefore, parseISO } from 'date-fns';
import { ko } from 'date-fns/locale';

const NOON = 12;
const HALF_HOUR_MINUTES = 30;
const MINUTES_PER_DAY = 1440;
const BUSINESS_DAY_START_HOUR = 9;

export const BUSINESS_DAY_START_TIME = '09:00:00';

const PERIOD_STARTS = [
  { from: 20, label: '밤' },
  { from: 18, label: '저녁' },
  { from: 12, label: '오후' },
  { from: 5, label: '오전' },
  { from: 1, label: '새벽' },
  { from: 0, label: '밤' },
] as const;

export const toApiDateTime = (date: Date): string => format(date, "yyyy-MM-dd'T'HH:mm:ss");

export const formatDayLabel = (date: string): string => format(parseISO(date), 'M/d (EEE)', { locale: ko });

export const formatShortDay = (date: string): string => format(parseISO(date), 'M/d');

export const formatLongDate = (date: string): string => format(parseISO(date), 'yyyy년 M월 d일');

export const formatMonthDay = (date: string): string => format(parseISO(date), 'M월 d일');

export function formatDateRangeLabel(startDate: string, endDate: string): string {
  if (startDate === endDate) return `${formatDayLabel(startDate)} 하루`;
  return `${formatDayLabel(startDate)} ~ ${formatDayLabel(endDate)}`;
}

const getPeriod = (hour: number): string => PERIOD_STARTS.find(({ from }) => hour >= from)?.label ?? '';

const getHour12 = (hour: number): number => hour % NOON || NOON;

function formatMinutePart(minute: number, usesHalf: boolean): string {
  if (minute === 0) return '';
  if (usesHalf && minute === HALF_HOUR_MINUTES) return ' 반';
  return ` ${minute}분`;
}

/** 밤 9시 45분 */
export function formatClock(dateTime: string): string {
  const date = parseISO(dateTime);
  return `${getPeriod(date.getHours())} ${getHour12(date.getHours())}시${formatMinutePart(date.getMinutes(), false)}`;
}

/** 21:45 */
export const formatDigitalClock = (dateTime: string): string => format(parseISO(dateTime), 'HH:mm');

/** 8시 반 */
export function formatAxisClock(dateTime: string): string {
  const date = parseISO(dateTime);
  return `${getHour12(date.getHours())}시${formatMinutePart(date.getMinutes(), true)}`;
}

/** 밤 8시 반 */
export function formatHalfHourClock(dateTime: string): string {
  const date = parseISO(dateTime);
  return `${getPeriod(date.getHours())} ${formatAxisClock(dateTime)}`;
}

/** 밤 8시 반 ~ 9시 반 */
export function formatClockRange(from: string, until: string): string {
  const isSamePeriod = getPeriod(parseISO(from).getHours()) === getPeriod(parseISO(until).getHours());
  const untilLabel = isSamePeriod ? formatAxisClock(until) : formatHalfHourClock(until);
  return `${formatHalfHourClock(from)} ~ ${untilLabel}`;
}

export const addHalfHour = (dateTime: string): string => toApiDateTime(addMinutes(parseISO(dateTime), HALF_HOUR_MINUTES));

export const addOneHour = (dateTime: string): string => toApiDateTime(addMinutes(parseISO(dateTime), HALF_HOUR_MINUTES * 2));

export const isBeforeDateTime = (dateTime: string, other: string): boolean => isBefore(parseISO(dateTime), parseISO(other));

export const getMinutesBetween = (from: string, until: string): number => differenceInMinutes(parseISO(until), parseISO(from));

/** 영업일은 오전 9시부터 다음 날 오전 9시까지다 */
export function getBusinessDaySlots(date: string): string[] {
  const start = addMinutes(parseISO(date), BUSINESS_DAY_START_HOUR * HALF_HOUR_MINUTES * 2);
  return Array.from({ length: MINUTES_PER_DAY / HALF_HOUR_MINUTES + 1 }, (_, index) => toApiDateTime(addMinutes(start, index * HALF_HOUR_MINUTES)));
}

export const isNextDay = (date: string, previousDate: string): boolean => differenceInCalendarDays(parseISO(date), parseISO(previousDate)) === 1;

export const getDaysUntil = (date: string, today: string): number => differenceInCalendarDays(parseISO(date), parseISO(today));

export const addDaysToDate = (date: string, days: number): string => format(addDays(parseISO(date), days), 'yyyy-MM-dd');
