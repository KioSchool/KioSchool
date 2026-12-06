// 강조가 여럿 켜져도(사이드바를 열면 위쪽 '테이블 설정'도 그대로 켜져 있다) 말풍선은 대상이 보이는 것 중 가장 나중에 켜진 하나만 띄운다
const guideTargetVisibility = new Map<number, boolean>();
let lastGuideId = 0;

export function registerOnboardingGuide() {
  lastGuideId += 1;
  guideTargetVisibility.set(lastGuideId, false);

  return lastGuideId;
}

export function unregisterOnboardingGuide(id: number) {
  guideTargetVisibility.delete(id);
}

export function setOnboardingGuideTargetVisible(id: number, isVisible: boolean) {
  if (!guideTargetVisibility.has(id)) return;

  guideTargetVisibility.set(id, isVisible);
}

export function hasNewerVisibleOnboardingGuide(id: number) {
  return Array.from(guideTargetVisibility).some(([otherId, isVisible]) => otherId > id && isVisible);
}
