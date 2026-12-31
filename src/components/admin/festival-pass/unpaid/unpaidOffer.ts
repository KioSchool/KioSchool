import type { ReactNode } from 'react';
import type { FestivalPassOffer } from '@utils/festivalPass';

/**
 * 결제 전 화면들이 함께 쓰는 값. 입금을 기다리는 동안에는 depositStatus가,
 * 축제가 지금 파는 시즌보다 뒤일 때는 missingPassNotice가 가격 자리에 들어간다
 */
export interface UnpaidOffer {
  offer: FestivalPassOffer | null;
  expiresOn: string | null;
  isOwner: boolean;
  depositStatus: ReactNode;
  missingPassNotice: ReactNode;
  onStart: () => void;
}
