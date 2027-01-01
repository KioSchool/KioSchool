import type { Festival } from '@@types/festivalPass';
import { formatDayLabel } from './festivalPassTime';

export const FESTIVAL_PASS_TAB = {
  PREP: 'prep',
  UNDECIDED: 'undecided',
  RESULT: 'result',
} as const;

/** 준비, 결산, 또는 축제 날짜(yyyy-MM-dd) */
export type FestivalPassTab = string;

export const FESTIVAL_PASS_TAB_PARAM = 'tab';

export function getFestivalPassTabs(festival: Festival | null, today: string): { value: FestivalPassTab; label: string; disabled?: boolean }[] {
  const dayTabs = festival
    ? festival.days.map(({ date }) => ({ value: date, label: formatDayLabel(date), disabled: date > today }))
    : [{ value: FESTIVAL_PASS_TAB.UNDECIDED, label: '날짜 미정', disabled: true }];

  return [
    { value: FESTIVAL_PASS_TAB.PREP, label: '준비' },
    ...dayTabs,
    { value: FESTIVAL_PASS_TAB.RESULT, label: '결산', disabled: festival?.phase !== 'ENDED' },
  ];
}

export function getDefaultTab(festival: Festival | null, today: string): FestivalPassTab {
  if (!festival || festival.phase === 'UPCOMING') return FESTIVAL_PASS_TAB.PREP;
  if (festival.phase === 'ENDED') return FESTIVAL_PASS_TAB.RESULT;

  const startedDays = festival.days.filter(({ date }) => date <= today);
  return startedDays[startedDays.length - 1]?.date ?? FESTIVAL_PASS_TAB.PREP;
}

/** 주소에 적힌 탭이 아직 열리지 않았거나 없는 날짜면 기본 탭을 쓴다 */
export function resolveTab(requestedTab: string | null, festival: Festival | null, today: string): FestivalPassTab {
  const requested = getFestivalPassTabs(festival, today).find(({ value, disabled }) => value === requestedTab && !disabled);
  return requested?.value ?? getDefaultTab(festival, today);
}
