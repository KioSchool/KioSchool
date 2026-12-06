import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';
import { OnboardingLocalProgress } from '@@types/index';

// 키는 주점 id. 계산 방식 저장·QR 다운로드·운영 연습처럼 서버가 모르는 온보딩 진행을 들고 있다.
export const adminOnboardingProgressAtom = atomWithStorage<Record<string, OnboardingLocalProgress>>('adminOnboardingProgress', {}, undefined, {
  getOnInit: true,
});

// 연습을 끝내는 중에는 폴링으로 받은 테이블 상태로 진행을 다시 판정하지 않는다(같은 끝내기가 두 번 돈다).
export const adminPracticeBusyAtom = atom(false);
