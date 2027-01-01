import { useState } from 'react';
import styled from '@emotion/styled';
import type { SoldOutItem } from '@@types/festivalPass';
import PassSelect from '@components/admin/festival-pass/common/PassSelect';
import SectionCard from '@components/admin/festival-pass/common/SectionCard';
import { FestivalPassColor } from '@resources/colors';
import { getUnavailableLabel, toPercent } from '@utils/festivalPass';
import { formatClock } from '@utils/festivalPassTime';
import { formatCurrency, formatManwon, formatNumber } from '@utils/formatNumber';
import { withObjectParticle, withSubjectParticle } from '@utils/koreanParticle';
import FactList, { Fact } from './FactList';

const SELECT_WIDTH = 170;

const Notice = styled.p`
  margin: 0;
  color: ${FestivalPassColor.CAPTION};
  font-size: 13px;
  line-height: 1.5;
  white-space: pre-line;
`;

function getFacts({ name, price, soldOutAt, ordersBefore, ordersBeforeWithMenu, ordersAfter, shortageQuantity, missedRevenue }: SoldOutItem): Fact[] {
  const facts: Fact[] = [{ label: '품절된 시각', value: formatClock(soldOutAt) }];
  if (ordersAfter !== null) facts.push({ label: '품절 뒤에 들어온 주문', value: `${formatNumber(ordersAfter)}건` });
  if (ordersBefore && ordersBeforeWithMenu !== null) {
    facts.push({
      label: `품절 전 주문 중 ${withObjectParticle(name)} 시킨 주문`,
      value: `${ordersBefore}건 중 ${ordersBeforeWithMenu}건 (${toPercent(ordersBeforeWithMenu / ordersBefore)}%)`,
    });
  }
  if (shortageQuantity !== null) facts.push({ label: `더 팔 수 있었던 ${name}`, value: `${shortageQuantity}개쯤` });
  if (shortageQuantity !== null && missedRevenue !== null) {
    facts.push({ label: `놓친 금액 (${shortageQuantity}개 × ${formatCurrency(price)})`, value: `약 ${formatManwon(missedRevenue)}`, isAccent: true });
  }
  return facts;
}

interface ShortageReasonCardProps {
  items: SoldOutItem[];
}

function ShortageReasonCard({ items }: ShortageReasonCardProps) {
  const [selectedId, setSelectedId] = useState(items[0].productId);
  const item = items.find(({ productId }) => productId === selectedId) ?? items[0];
  const { name, shortageQuantity, unavailableReason } = item;
  const title = shortageQuantity ? `${withSubjectParticle(name)} ${shortageQuantity}개쯤 부족했다고 본 이유` : `${name} 품절 기록`;

  return (
    <SectionCard
      title={title}
      rightAction={
        items.length > 1 && (
          <PassSelect
            ariaLabel="품절된 메뉴"
            width={SELECT_WIDTH}
            value={String(item.productId)}
            options={items.map((option) => ({ value: String(option.productId), label: option.name }))}
            onChange={(value) => setSelectedId(Number(value))}
          />
        )
      }
    >
      <FactList facts={getFacts(item)} />
      <Notice>
        {unavailableReason
          ? `${getUnavailableLabel(unavailableReason)} 그래서 부족했던 개수는 계산하지 않았어요.`
          : '품절 시각은 품절 버튼을 누른 때 기준\n밤늦게는 주문이 줄어서 20%를 빼고 계산'}
      </Notice>
    </SectionCard>
  );
}

export default ShortageReasonCard;
