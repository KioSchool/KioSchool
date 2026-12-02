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

const SECTION_TOP_GAP_PX = 8;

// 줄여 그린 화면(transform: scale) 안에서는 눈에 보이는 거리와 스크롤 거리가 달라 배율로 나눠 쓴다
const getDrawScale = (element: HTMLElement) => (element.offsetWidth > 0 ? element.getBoundingClientRect().width / element.offsetWidth : 1);

const findScrollArea = (element: HTMLElement, axis: 'x' | 'y') => {
  let area = element.parentElement;
  while (area) {
    const overflow = getComputedStyle(area)[axis === 'x' ? 'overflowX' : 'overflowY'];
    const hasRoom = axis === 'x' ? area.scrollWidth > area.clientWidth : area.scrollHeight > area.clientHeight;
    if (hasRoom && /(auto|scroll)/.test(overflow)) return area;
    area = area.parentElement;
  }
  return null;
};

/** 폰 주문판에서 카드가 화면 가장자리에 반쯤 잘려 보이지 않게, 그 카드를 줄 왼쪽 첫 칸에 두고 카드가 있는 줄 제목을 화면 위에 맞춘다 */
export function alignDemoOrderCard(card: HTMLElement) {
  const row = findScrollArea(card, 'x');
  if (row) {
    const left = row.scrollLeft + (card.getBoundingClientRect().left - row.getBoundingClientRect().left) / getDrawScale(row);
    row.scrollTo({ left, behavior: 'smooth' });
  }
  const section = card.closest<HTMLElement>('[data-demo-status]');
  const area = section && findScrollArea(section, 'y');
  if (!section || !area) return;
  const isFirstSection = section.parentElement?.querySelector('[data-demo-status]') === section;
  const top = area.scrollTop + (section.getBoundingClientRect().top - area.getBoundingClientRect().top) / getDrawScale(area) - SECTION_TOP_GAP_PX;
  area.scrollTo({ top: isFirstSection ? 0 : top, behavior: 'smooth' });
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
