import infoBusyTime from '@resources/image/festival-pass/infoBusyTime.svg';
import infoPrep from '@resources/image/festival-pass/infoPrep.png';
import infoPrice from '@resources/image/festival-pass/infoPrice.svg';
import infoRank from '@resources/image/festival-pass/infoRank.svg';
import infoRecap from '@resources/image/festival-pass/infoRecap.png';
import infoSales from '@resources/image/festival-pass/infoSales.svg';
import infoServing from '@resources/image/festival-pass/infoServing.png';
import infoSet from '@resources/image/festival-pass/infoSet.png';
import infoSettlement from '@resources/image/festival-pass/infoSettlement.svg';
import infoShortage from '@resources/image/festival-pass/infoShortage.svg';
import infoStay from '@resources/image/festival-pass/infoStay.svg';

export interface InfoTileData {
  title: string;
  image: string;
  isFullImage?: true;
}

/** 한 단계에 함께 밝아지는 칸들 */
export interface InfoTileStep {
  when: string;
  tiles: InfoTileData[];
}

const RANK: InfoTileData = { title: '우리 순위', image: infoRank };
const BUSY_TIME: InfoTileData = { title: '바빴던 시간', image: infoBusyTime };
const STAY: InfoTileData = { title: '손님이 머문 시간', image: infoStay };
const PREP: InfoTileData = { title: '준비할 개수', image: infoPrep };
const SET_MENU: InfoTileData = { title: '세트 메뉴 추천', image: infoSet };

const AFTER_FESTIVAL_STEP: InfoTileStep = {
  when: '축제가 끝나면',
  tiles: [
    { title: 'RECAP', image: infoRecap, isFullImage: true },
    { title: '결산', image: infoSettlement },
  ],
};

export const BEFORE_FESTIVAL_STEPS: InfoTileStep[] = [
  {
    when: '축제 전',
    tiles: [
      { title: '하루 매출', image: infoSales },
      { title: '메뉴 가격 비교', image: infoPrice },
    ],
  },
  { when: '영업하는 날', tiles: [PREP, SET_MENU] },
  { when: '다음 날', tiles: [RANK, BUSY_TIME] },
  AFTER_FESTIVAL_STEP,
];

export const SOLD_OUT_DAY_STEPS: InfoTileStep[] = [
  { when: '어제', tiles: [{ title: '부족했던 개수', image: infoShortage }, RANK, BUSY_TIME, STAY] },
  { when: '오늘', tiles: [PREP, SET_MENU] },
  AFTER_FESTIVAL_STEP,
];

export const NORMAL_DAY_STEPS: InfoTileStep[] = [
  { when: '어제', tiles: [RANK, { title: '음식 나가는 시간', image: infoServing }, BUSY_TIME, STAY] },
  { when: '오늘', tiles: [PREP, SET_MENU] },
  AFTER_FESTIVAL_STEP,
];
