import type { PrepQuantities } from '@@types/festivalPass';
import useFestivalPassFetch from '@hooks/admin/useFestivalPassFetch';
import { formatNumber } from '@utils/formatNumber';
import DarkHero from './DarkHero';
import HeroAccent from './HeroAccent';
import HeroFacts, { HeroFact } from './HeroFacts';

interface SummaryHeroProps {
  workspaceId: number;
  dayWord: string;
  prepDate: string | null;
  orderCount: number;
  hasSoldOut: boolean;
  facts: HeroFact[];
}

/** 품절도 없고 순위도 자랑할 만하지 않은 날은 오늘 준비로 바로 넘어가게 한다 */
function SummaryHero({ workspaceId, dayWord, prepDate, orderCount, hasSoldOut, facts }: SummaryHeroProps) {
  const prep = useFestivalPassFetch<PrepQuantities>(prepDate && '/prep-quantities', { workspaceId, date: prepDate ?? undefined });
  const expectedOrders = prep.data?.expectedOrders;
  const orderLabel = `주문 ${formatNumber(expectedOrders ?? orderCount)}건`;
  const recordLine = `${dayWord} 주문 ${formatNumber(orderCount)}건을 보고 메뉴별 개수를 추천드려요.`;
  const soldOutLine = hasSoldOut ? '품절된 메뉴가 있었어요.' : '품절된 메뉴는 없었어요.';

  return (
    <DarkHero
      title={
        expectedOrders ? (
          <span>
            오늘은 <HeroAccent>{orderLabel}</HeroAccent>을
            <br />
            예상해요
          </span>
        ) : (
          <span>
            {dayWord}
            <br />
            <HeroAccent>{orderLabel}</HeroAccent>을 받았어요
          </span>
        )
      }
      description={expectedOrders ? `${recordLine}\n${dayWord} ${soldOutLine}` : soldOutLine}
    >
      <HeroFacts facts={facts} />
    </DarkHero>
  );
}

export default SummaryHero;
