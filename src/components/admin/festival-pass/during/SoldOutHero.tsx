import type { MenuPairs, PrepQuantities } from '@@types/festivalPass';
import useFestivalPassFetch from '@hooks/admin/useFestivalPassFetch';
import { formatClock } from '@utils/festivalPassTime';
import { formatManwon } from '@utils/formatNumber';
import { withSubjectParticle, withTopicParticle } from '@utils/koreanParticle';
import type { ShortageItem } from '@utils/soldOut';
import DarkHero from './DarkHero';
import HeroAccent from './HeroAccent';
import SetMenuTask from './SetMenuTask';
import SoldOutTimeCard from './SoldOutTimeCard';

interface SoldOutHeroProps {
  workspaceId: number;
  recordDate: string;
  dayWord: string;
  // 오늘 준비할 개수를 권할 날짜. 지난 날을 다시 볼 때는 null
  prepDate: string | null;
  item: ShortageItem;
  menuPairs: MenuPairs | null;
}

function SoldOutHero({ workspaceId, recordDate, dayWord, prepDate, item, menuPairs }: SoldOutHeroProps) {
  const prep = useFestivalPassFetch<PrepQuantities>(prepDate && '/prep-quantities', { workspaceId, date: prepDate ?? undefined });
  const recommendedQuantity = prep.data?.menus.find(({ productId }) => productId === item.productId)?.recommendedQuantity;
  const { name, soldQuantity, soldOutAt, shortageQuantity, missedRevenue } = item;

  const title = recommendedQuantity ? (
    <span>
      {withTopicParticle(name)} 오늘
      <br />
      <HeroAccent>{recommendedQuantity}개</HeroAccent>를 추천드려요
    </span>
  ) : (
    <span>
      {withSubjectParticle(name)}
      <br />
      <HeroAccent>{shortageQuantity}개쯤</HeroAccent> 부족했어요
    </span>
  );
  const recordTopic = prepDate ? `${dayWord}는` : dayWord;

  return (
    <DarkHero
      title={title}
      description={`${recordTopic} ${soldQuantity}개를 팔고 ${formatClock(soldOutAt)}에 품절됐어요.\n${shortageQuantity}개만 더 있었다면 ${formatManwon(
        missedRevenue,
      )}쯤 더 팔았을 거예요.`}
      footer={menuPairs && <SetMenuTask workspaceId={workspaceId} menuPairs={menuPairs} dayWord={dayWord} />}
    >
      <SoldOutTimeCard workspaceId={workspaceId} recordDate={recordDate} dayWord={dayWord} item={item} isToday={prepDate !== null} />
    </DarkHero>
  );
}

export default SoldOutHero;
