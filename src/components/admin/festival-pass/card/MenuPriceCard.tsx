import styled from '@emotion/styled';
import { useNavigate } from 'react-router-dom';
import { FESTIVAL_PASS_FEATURE } from '@constants/analytics';
import type { MenuPrice } from '@@types/festivalPass';
import CardMessage from '@components/admin/festival-pass/common/CardMessage';
import PassButton from '@components/admin/festival-pass/common/PassButton';
import SectionCard from '@components/admin/festival-pass/common/SectionCard';
import { getAdminProductsPath } from '@constants/routes';
import { Color, FestivalPassColor } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import { getComparedMenus } from '@utils/menuPrice';
import CardList from './CardList';
import MenuPriceRow from './MenuPriceRow';

const TRACK_HEADROOM = 1.1;

const Legend = styled.div`
  color: ${FestivalPassColor.CAPTION};
  font-size: 13px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 90px 210px 150px;
`;

const LegendItem = styled.span<{ isOurs?: boolean }>`
  gap: 6px;
  color: ${({ isOurs }) => (isOurs ? FestivalPassColor.ACCENT_TEXT : FestivalPassColor.SUB_TEXT)};
  font-weight: 700;
  ${rowFlex({ justify: 'flex-end', align: 'center' })}
`;

const LegendMark = styled.i<{ isOurs?: boolean }>`
  width: ${({ isOurs }) => (isOurs ? 10 : 20)}px;
  height: ${({ isOurs }) => (isOurs ? 10 : 8)}px;
  border-radius: 10px;
  background: ${({ isOurs }) => (isOurs ? Color.KIO_ORANGE : '#bfc7cf')};
`;

const Footer = styled.div`
  ${rowFlex({ justify: 'flex-end' })}
`;

interface MenuPriceCardProps {
  menus: MenuPrice[];
  workspaceId: number;
  headline?: string;
  isExample?: boolean;
}

function MenuPriceCard({ menus, workspaceId, headline, isExample = false }: MenuPriceCardProps) {
  const navigate = useNavigate();
  const comparedMenus = getComparedMenus(menus);
  const maxPrice = Math.max(...comparedMenus.map(({ price, priceP75 }) => Math.max(price, priceP75))) * TRACK_HEADROOM;

  if (comparedMenus.length === 0) {
    return (
      <SectionCard title="메뉴 가격">
        <CardMessage>같은 메뉴를 판 주점이 적어서 비교할 수 있는 메뉴가 아직 없어요.</CardMessage>
      </SectionCard>
    );
  }

  return (
    <SectionCard
      title="메뉴 가격"
      headline={headline ?? `등록한 메뉴 ${comparedMenus.length}개를 다른 주점과 비교했어요`}
      description={isExample ? undefined : '파는 주점이 적은 메뉴와 음료 제외'}
      isExample={isExample}
    >
      <Legend>
        메뉴
        <LegendItem isOurs>
          <LegendMark isOurs />
          우리 가격
        </LegendItem>
        <span />
        <LegendItem>
          <LegendMark />
          다른 주점 가격
        </LegendItem>
      </Legend>
      <CardList>
        {comparedMenus.map((menu) => (
          <MenuPriceRow key={menu.productId} menu={menu} maxPrice={maxPrice} />
        ))}
      </CardList>
      <Footer>
        <PassButton
          data-pass-feature={FESTIVAL_PASS_FEATURE.MENU_PRICE}
          width={132}
          height={36}
          font={13}
          variant="outline"
          disabled={isExample}
          onClick={() => navigate(getAdminProductsPath(workspaceId))}
        >
          가격 고치기
        </PassButton>
      </Footer>
    </SectionCard>
  );
}

export default MenuPriceCard;
