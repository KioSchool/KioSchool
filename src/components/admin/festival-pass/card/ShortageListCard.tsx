import styled from '@emotion/styled';
import type { SoldOutItem } from '@@types/festivalPass';
import SectionCard from '@components/admin/festival-pass/common/SectionCard';
import { formatDigitalClock } from '@utils/festivalPassTime';
import { formatManwon } from '@utils/formatNumber';
import { withSubjectParticle } from '@utils/koreanParticle';
import CardList from './CardList';
import ListRow from './ListRow';

const Amount = styled.strong`
  font-size: 18px;
`;

interface ShortageListCardProps {
  items: SoldOutItem[];
  dayWord: string;
  isExample?: boolean;
}

function ShortageListCard({ items, dayWord, isExample = false }: ShortageListCardProps) {
  const [topItem] = items;

  return (
    <SectionCard
      title="부족했던 메뉴"
      headline={`${dayWord} ${withSubjectParticle(topItem.name)} ${topItem.shortageQuantity ?? 0}개쯤 부족했어요`}
      isExample={isExample}
    >
      <CardList>
        {items.map(({ productId, name, soldOutAt, shortageQuantity, missedRevenue }) => (
          <ListRow key={productId} name={name} caption={`${formatDigitalClock(soldOutAt)} 품절 · ${shortageQuantity ?? 0}개쯤 부족`}>
            <Amount>약 {formatManwon(missedRevenue ?? 0)}</Amount>
          </ListRow>
        ))}
      </CardList>
    </SectionCard>
  );
}

export default ShortageListCard;
