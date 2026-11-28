import { match } from 'ts-pattern';
import { DemoPlayEvent, DemoTarget } from '@constants/data/demo/demoMobileScenes';
import { markDemoAuto } from './demoAnalytics';

const matchesText = (element: Element, target: DemoTarget) => {
  const text = element.textContent?.trim() ?? '';
  if (target.text !== undefined) return text === target.text;
  if (target.textIncludes !== undefined) return text.includes(target.textIncludes);
  return true;
};

export function findDemoTarget(root: ParentNode, target: DemoTarget): HTMLElement | null {
  const candidates = Array.from(root.querySelectorAll<HTMLElement>(target.selector));
  return candidates.find((element) => matchesText(element, target)) ?? null;
}

const isPinned = (element: HTMLElement) => /^(fixed|sticky)$/.test(getComputedStyle(element).position);

const isScrollable = (element: HTMLElement) => element.scrollHeight > element.clientHeight && /(auto|scroll)/.test(getComputedStyle(element).overflowY);

/** 요소가 스크롤 영역 밖에 있으면 가운데로 내려 보여 준다. 화면에 붙어 있는 버튼(장바구니 바 등)은 스크롤과 상관없으므로 건드리지 않는다 */
export function revealDemoTarget(element: HTMLElement) {
  let area: HTMLElement | null = element;
  while (area && !isScrollable(area)) {
    if (isPinned(area)) return;
    area = area.parentElement;
  }
  if (!area || area === element) return;

  const areaRect = area.getBoundingClientRect();
  const rect = element.getBoundingClientRect();
  if (rect.top >= areaRect.top && rect.bottom <= areaRect.bottom) return;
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
