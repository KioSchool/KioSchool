import { useNavigate } from 'react-router-dom';
import { FESTIVAL_PASS_FEATURE } from '@constants/analytics';
import type { PopularMenu } from '@@types/festivalPass';
import PassButton from '@components/admin/festival-pass/common/PassButton';
import SectionCard from '@components/admin/festival-pass/common/SectionCard';
import { getAdminProductAddPath, PRODUCT_EDITOR_VALUE } from '@constants/routes';
import { formatCurrency } from '@utils/formatNumber';
import { getQuantityShareLabel } from '@utils/menuPrice';
import CardList from './CardList';
import ListRow from './ListRow';

const MAX_MENUS = 4;

interface PopularMenuCardProps {
  menus: PopularMenu[];
  workspaceId: number;
  isExample?: boolean;
}

function PopularMenuCard({ menus, workspaceId, isExample = false }: PopularMenuCardProps) {
  const navigate = useNavigate();

  return (
    <SectionCard title="우리 메뉴판에 없는 인기 메뉴" isExample={isExample}>
      <CardList>
        {menus.slice(0, MAX_MENUS).map((menu) => (
          <ListRow key={menu.name} name={menu.name} caption={`보통 ${formatCurrency(menu.priceMedian)} · ${getQuantityShareLabel(menu)}`}>
            <PassButton
              data-pass-feature={FESTIVAL_PASS_FEATURE.MENU_ADD}
              width={72}
              height={32}
              font={13}
              variant="outline"
              disabled={isExample}
              onClick={() => navigate(getAdminProductAddPath(workspaceId, PRODUCT_EDITOR_VALUE.SINGLE))}
            >
              추가하기
            </PassButton>
          </ListRow>
        ))}
      </CardList>
    </SectionCard>
  );
}

export default PopularMenuCard;
