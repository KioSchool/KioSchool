import { match } from 'ts-pattern';
import { DemoPlayEvent, DemoTarget } from '@constants/data/demo/demoMobileScenes';
import { markDemoAuto } from './demoAnalytics';

const matchesText = (element: Element, target: DemoTarget) => {
  const text = element.textContent?.trim() ?? '';
  if (target.text !== undefined) return text === target.text;
  if (target.textIncludes !== undefined) return text.includes(target.textIncludes);
  return true;
};

const textLength = (element: Element) => element.textContent?.trim().length ?? 0;

/** 글자로 고를 때는 그 글자를 품은 바깥 상자들도 걸리므로 글자가 가장 짧은(가장 안쪽) 요소를 고른다 */
export function findDemoTarget(root: ParentNode, target: DemoTarget): HTMLElement | null {
  const candidates = Array.from(root.querySelectorAll<HTMLElement>(target.selector)).filter((element) => matchesText(element, target));
  const hasTextFilter = target.text !== undefined || target.textIncludes !== undefined;
  if (!hasTextFilter) return candidates[0] ?? null;
  return candidates.reduce<HTMLElement | null>((best, element) => (best === null || textLength(element) < textLength(best) ? element : best), null);
}

const isPinned = (element: HTMLElement) => /^(fixed|sticky)$/.test(getComputedStyle(element).position);

const isScrollable = (element: HTMLElement) => element.scrollHeight > element.clientHeight && /(auto|scroll)/.test(getComputedStyle(element).overflowY);

const REVEAL_MARGIN_PX = 48;

/** 요소의 가운데 점을 다른 요소(아래에 붙은 버튼 바 등)가 덮고 있는지 */
export function isDemoTargetCovered(element: HTMLElement) {
  const rect = element.getBoundingClientRect();
  const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
  return hit !== null && !element.contains(hit) && !hit.contains(element);
}

/** 요소가 스크롤 영역 가장자리 밖이나 덮인 자리에 있으면 가운데로 내려 보여 준다. 화면에 붙어 있는 버튼(장바구니 바 등)은 스크롤과 상관없으므로 건드리지 않는다 */
export function revealDemoTarget(element: HTMLElement) {
  let area: HTMLElement | null = element;
  while (area && !isScrollable(area)) {
    if (isPinned(area)) return;
    area = area.parentElement;
  }
  if (!area || area === element) return;

  const areaRect = area.getBoundingClientRect();
  const rect = element.getBoundingClientRect();
  const isComfortable = rect.top >= areaRect.top + REVEAL_MARGIN_PX && rect.bottom <= areaRect.bottom - REVEAL_MARGIN_PX;
  if (isComfortable && !isDemoTargetCovered(element)) return;
  area.scrollTo({ top: area.scrollTop + rect.top - areaRect.top - (areaRect.height - rect.height) / 2, behavior: 'smooth' });
}

/** 폰 재생 장면이 정해진 시각에 실제 화면의 버튼을 누르거나 스크롤한다 */
export function runDemoPlayEvent(root: HTMLElement | null, event: DemoPlayEvent) {
  if (!root) return;
  const element = findDemoTarget(root, event.target);
  if (!element) return;

  match(event.kind)
    .with('scroll', () => element.scrollTo({ top: event.scrollTop ?? 0, behavior: 'smooth' }))
    .with('press', () => {
      markDemoAuto();
      element.click();
    })
    .exhaustive();
}
