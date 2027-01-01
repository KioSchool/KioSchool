import { useNavigate } from 'react-router-dom';
import { FESTIVAL_PASS_FEATURE } from '@constants/analytics';
import type { MenuPair, MenuPairs } from '@@types/festivalPass';
import CardMessage from '@components/admin/festival-pass/common/CardMessage';
import PassButton from '@components/admin/festival-pass/common/PassButton';
import SectionCard from '@components/admin/festival-pass/common/SectionCard';
import { getAdminProductAddPath, PRODUCT_EDITOR_VALUE } from '@constants/routes';
import { formatCurrency, formatNumber } from '@utils/formatNumber';
import { withAndParticle, withObjectParticle } from '@utils/koreanParticle';
import CardList from './CardList';
import ListRow from './ListRow';

const MAX_PAIRS = 3;

const getPairName = ({ products }: MenuPair): string => products.map(({ name }) => name).join(' + ');

const getPairPrice = ({ products }: MenuPair): number => products.reduce((sum, { price }) => sum + price, 0);

interface MenuPairCardProps {
  title: string;
  menuPairs: MenuPairs;
  workspaceId: number;
  // 화면의 다른 곳에서 이미 첫 조합을 권하고 있으면 제목을 줄인다
  hasHeadline: boolean;
  isExample?: boolean;
}

function MenuPairCard({ title, menuPairs, workspaceId, hasHeadline, isExample = false }: MenuPairCardProps) {
  const navigate = useNavigate();
  const pairs = menuPairs.pairs.slice(0, MAX_PAIRS);
  const [first, second] = pairs[0]?.products ?? [];
  const headline = hasHeadline && first && second ? `${withAndParticle(first.name)} ${withObjectParticle(second.name)} 함께 많이 주문했어요` : undefined;

  return (
    <SectionCard title={title} headline={headline} isExample={isExample}>
      {pairs.length === 0 && <CardMessage>함께 주문한 메뉴 기록이 아직 적어요.</CardMessage>}
      <CardList>
        {pairs.map((pair, index) => (
          <ListRow
            key={pair.products.map(({ productId }) => productId).join('-')}
            name={getPairName(pair)}
            caption={`주문 ${formatNumber(menuPairs.orderCount)}건 중 ${pair.orderCount}건 · 두 메뉴를 합치면 ${formatCurrency(getPairPrice(pair))}`}
          >
            <PassButton
              data-pass-feature={FESTIVAL_PASS_FEATURE.SET_MENU}
              width={132}
              height={32}
              font={13}
              variant={hasHeadline && index === 0 ? 'primary' : 'outline'}
              disabled={isExample}
              onClick={() => navigate(getAdminProductAddPath(workspaceId, PRODUCT_EDITOR_VALUE.SET))}
            >
              세트 메뉴 만들기
            </PassButton>
          </ListRow>
        ))}
      </CardList>
    </SectionCard>
  );
}

export default MenuPairCard;
