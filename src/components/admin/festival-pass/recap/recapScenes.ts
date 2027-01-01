import recapMenu from '@resources/image/festival-pass/recapMenu.webp';
import recapMenuPaid from '@resources/image/festival-pass/recapMenuPaid.webp';
import recapTeam from '@resources/image/festival-pass/recapTeam.webp';
import recapTeamPaid from '@resources/image/festival-pass/recapTeamPaid.webp';
import recapMenuVideo from '@resources/video/recapMenu.mp4';
import recapMenuPaidVideo from '@resources/video/recapMenuPaid.mp4';
import recapTeamVideo from '@resources/video/recapTeam.mp4';
import recapTeamPaidVideo from '@resources/video/recapTeamPaid.mp4';

export type RecapSceneType = 'menu' | 'nickname' | 'team';
export type RecapHeroVariant = 'unpaid' | 'paid';

interface RecapSceneMedia {
  // 동영상이 뜨기 전과 움직임 줄이기를 켠 기기에서 보여 준다
  image: string;
  video: string;
}

interface RecapScene {
  type: RecapSceneType;
  tone: 'yellow' | 'dark' | 'pink';
  // 별명 장면은 동영상 대신 NicknameCards가 카드를 그린다
  media?: Record<RecapHeroVariant, RecapSceneMedia>;
  unpaidDescription: string;
  getPaidDescription: (periodLabel: string) => string;
  paidButtonLabel: string;
}

export const RECAP_SCENES: RecapScene[] = [
  {
    type: 'menu',
    tone: 'yellow',
    media: { unpaid: { image: recapMenu, video: recapMenuVideo }, paid: { image: recapMenuPaid, video: recapMenuPaidVideo } },
    unpaidDescription: '우리 축제를 40초 동영상으로 만들어 드려요',
    getPaidDescription: (periodLabel) => `${periodLabel} 동안의 축제를 RECAP으로 만들었어요`,
    paidButtonLabel: 'RECAP 보기',
  },
  {
    type: 'nickname',
    tone: 'dark',
    unpaidDescription: '받은 주문을 보고 별명 카드로 만들어 드려요',
    getPaidDescription: (periodLabel) => `${periodLabel} 동안의 주문을 보고 지어 드려요`,
    paidButtonLabel: 'RECAP 보기',
  },
  {
    type: 'team',
    tone: 'pink',
    media: { unpaid: { image: recapTeam, video: recapTeamVideo }, paid: { image: recapTeamPaid, video: recapTeamPaidVideo } },
    unpaidDescription: '손님에게 전할 감사 포스터로 만들어 드려요',
    getPaidDescription: (periodLabel) => `${periodLabel} 동안 우리 주점에 온 손님`,
    paidButtonLabel: '몇 팀인지 보기',
  },
];
