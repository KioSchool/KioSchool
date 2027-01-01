import recapMenu from '@resources/image/festival-pass/recapMenu.webp';
import recapMenuPaid from '@resources/image/festival-pass/recapMenuPaid.webp';
import recapNickname from '@resources/image/festival-pass/recapNickname.webp';
import recapNicknamePaid from '@resources/image/festival-pass/recapNicknamePaid.webp';
import recapTeam from '@resources/image/festival-pass/recapTeam.webp';
import recapTeamPaid from '@resources/image/festival-pass/recapTeamPaid.webp';

export type RecapSceneType = 'menu' | 'nickname' | 'team';

interface RecapScene {
  type: RecapSceneType;
  tone: 'yellow' | 'dark' | 'pink';
  image: string;
  paidImage: string;
  // 배경 이미지가 그림만 담아서 글자는 여기서 그린다
  unpaidDescription: string;
  getPaidDescription: (periodLabel: string) => string;
  paidButtonLabel: string;
}

export const RECAP_SCENES: RecapScene[] = [
  {
    type: 'menu',
    tone: 'yellow',
    image: recapMenu,
    paidImage: recapMenuPaid,
    unpaidDescription: '우리 축제를 40초 동영상으로 만들어 드려요',
    getPaidDescription: (periodLabel) => `${periodLabel} 동안의 축제를 RECAP으로 만들었어요`,
    paidButtonLabel: 'RECAP 보기',
  },
  {
    type: 'nickname',
    tone: 'dark',
    image: recapNickname,
    paidImage: recapNicknamePaid,
    unpaidDescription: '받은 주문을 보고 별명 카드로 만들어 드려요',
    getPaidDescription: (periodLabel) => `${periodLabel} 동안의 주문을 보고 지어 드려요`,
    paidButtonLabel: 'RECAP 보기',
  },
  {
    type: 'team',
    tone: 'pink',
    image: recapTeam,
    paidImage: recapTeamPaid,
    unpaidDescription: '손님에게 전할 감사 포스터로 만들어 드려요',
    getPaidDescription: (periodLabel) => `${periodLabel} 동안 우리 주점에 온 손님`,
    paidButtonLabel: '몇 팀인지 보기',
  },
];
