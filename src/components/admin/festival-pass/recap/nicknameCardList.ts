import cardBall from '@resources/image/festival-pass/recapCardBall.webp';
import cardBusy from '@resources/image/festival-pass/recapCardBusy.webp';
import cardMore from '@resources/image/festival-pass/recapCardMore.webp';
import cardNight from '@resources/image/festival-pass/recapCardNight.webp';
import cardOne from '@resources/image/festival-pass/recapCardOne.webp';
import cardOpen from '@resources/image/festival-pass/recapCardOpen.webp';
import cardSeat from '@resources/image/festival-pass/recapCardSeat.webp';
import cardStay from '@resources/image/festival-pass/recapCardStay.webp';
import { getLightKeyframes } from './nicknameCardMotion';
import type { RecapHeroVariant } from './recapScenes';

// 가운데 물음표 카드를 시계 방향으로 도는 순서
const CLOCKWISE_CARDS = [
  { image: cardOpen, color: '#7c3aed', row: 1, column: 1 },
  { image: cardBall, color: '#1a9cf0', row: 1, column: 2 },
  { image: cardMore, color: '#0e9f4f', row: 1, column: 3 },
  { image: cardOne, color: '#ef3b2d', row: 2, column: 3 },
  { image: cardStay, color: '#ff3b7f', row: 3, column: 3 },
  { image: cardNight, color: '#17124a', row: 3, column: 2 },
  { image: cardSeat, color: '#00a7b5', row: 3, column: 1 },
  { image: cardBusy, color: '#2b4bff', row: 2, column: 1 },
];

export const NICKNAME_CARDS = CLOCKWISE_CARDS.map((card, order) => ({
  ...card,
  light: getLightKeyframes(order, order === CLOCKWISE_CARDS.length - 1),
}));

export const NICKNAME_CARD_IMAGES = CLOCKWISE_CARDS.map(({ image }) => image);

export interface NicknameCardsLayout {
  left: number;
  top: number;
  scale: number;
  // 제목이 놓이는 왼쪽을 비우는 선. 위쪽 끝과 아래쪽 끝의 가로 위치
  textEdge: { top: number; bottom: number };
}

export const NICKNAME_CARDS_LAYOUT: Record<RecapHeroVariant, NicknameCardsLayout> = {
  unpaid: { left: 336, top: 14, scale: 1.2, textEdge: { top: 489, bottom: 560 } },
  paid: { left: 402, top: -49, scale: 1, textEdge: { top: 410, bottom: 470 } },
};
