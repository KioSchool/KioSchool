// 손님 화면과 함께 쓰는 메뉴에서도 부르므로 date-fns를 부르는 파일과 나눈다
import type { User } from '@@types/index';

/** 파는 시즌이 없고 산 적도 없으면 보여 줄 것이 없다 */
export function isFestivalPassOpen(user: User): boolean {
  const { festivalPass } = user;
  if (!festivalPass) return false;
  return festivalPass.status !== 'NOT_ON_SALE' || festivalPass.issuedSeasons.length > 0;
}

export const isFestivalPassActive = (user: User): boolean => user.festivalPass?.status === 'ACTIVE';
