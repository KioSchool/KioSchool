import { useRef } from 'react';
import styled from '@emotion/styled';
import { useAtom, useAtomValue } from 'jotai';
import { useNavigate } from 'react-router-dom';
import { FESTIVAL_PASS_FEATURE } from '@constants/analytics';
import type { DailySalesComparison, Festival, MenuPriceComparison, PopularMenu, PrepTaskType } from '@@types/festivalPass';
import type { Workspace } from '@@types/index';
import MenuPriceCard from '@components/admin/festival-pass/card/MenuPriceCard';
import ViewPlaceholder from '@components/admin/festival-pass/common/ViewPlaceholder';
import SplitRow from '@components/admin/festival-pass/layout/SplitRow';
import ViewStack from '@components/admin/festival-pass/layout/ViewStack';
import { MAX_TABLE_COUNT } from '@constants/layout';
import { getAdminProductAddPath, PRODUCT_EDITOR_VALUE } from '@constants/routes';
import useFestivalPassFetch from '@hooks/admin/useFestivalPassFetch';
import { adminProductsAtom } from '@jotai/admin/atoms';
import { festivalPassDismissedTasksAtom } from '@jotai/admin/festivalPassAtoms';
import { colFlex } from '@styles/flexStyles';
import { getComparedTableCounts, hasRevenue } from '@utils/dailySales';
import { formatCurrency, formatNumber } from '@utils/formatNumber';
import { getComparedMenus, getQuantityShareLabel, isExpensiveMenu } from '@utils/menuPrice';
import MenuCountCard from './MenuCountCard';
import MenuTile from './MenuTile';
import PrepHero from './PrepHero';
import TableGrowthCard from './TableGrowthCard';
import TableTaskCard from './TableTaskCard';
import TaskCard from './TaskCard';

const MAX_PRICE_TILES = 3;
const MAX_POPULAR_TILES = 2;
const DETAIL_ROW_RATIO = '680fr 412fr';

const PriceSection = styled.div`
  scroll-margin-top: 90px;

  & > section {
    height: 100%;
  }
`;

const SideColumn = styled.div`
  gap: 20px;
  ${colFlex()}
`;

interface PaidPrepViewProps {
  workspace: Workspace;
  festival: Festival | null;
  today: string;
}

function PaidPrepView({ workspace, festival, today }: PaidPrepViewProps) {
  const { id: workspaceId, tableCount } = workspace;
  const navigate = useNavigate();
  const priceSectionRef = useRef<HTMLDivElement>(null);
  const products = useAtomValue(adminProductsAtom);
  const [dismissedTasks, setDismissedTasks] = useAtom(festivalPassDismissedTasksAtom);
  const dailySales = useFestivalPassFetch<DailySalesComparison>('/benchmarks/daily-sales', {
    workspaceId,
    tableCounts: getComparedTableCounts(tableCount).join(','),
  });
  const menuPrices = useFestivalPassFetch<MenuPriceComparison>('/benchmarks/menu-prices', { workspaceId });
  const popularMenus = useFestivalPassFetch<{ menus: PopularMenu[] }>('/benchmarks/popular-menus', { workspaceId });

  const requests = [dailySales, menuPrices, popularMenus];
  if (!dailySales.data || !menuPrices.data || !popularMenus.data) {
    return <ViewPlaceholder hasError={requests.some(({ hasError }) => hasError)} onRetry={() => requests.forEach(({ refetch }) => refetch())} />;
  }

  const { menus, menuCount } = menuPrices.data;
  const dismissed = dismissedTasks[workspaceId] ?? [];
  const expensiveMenus = getComparedMenus(menus).filter(isExpensiveMenu);
  const newMenus = popularMenus.data.menus.slice(0, MAX_POPULAR_TILES);
  const taskConditions: { type: PrepTaskType; isNeeded: boolean }[] = [
    { type: 'tables', isNeeded: tableCount < MAX_TABLE_COUNT && dailySales.data.revenuePerExtraTable > 0 },
    { type: 'prices', isNeeded: expensiveMenus.length > 0 },
    { type: 'menus', isNeeded: newMenus.length > 0 },
  ];
  const tasks = taskConditions.filter(({ type, isNeeded }) => isNeeded && !dismissed.includes(type)).map(({ type }) => type);

  const getOrder = (type: PrepTaskType) => tasks.indexOf(type) + 1;
  const dismissTask = (type: PrepTaskType) => setDismissedTasks((prev) => ({ ...prev, [workspaceId]: [...dismissed, type] }));
  const similarSales = dailySales.data.rows.filter(hasRevenue).find((row) => row.tableCount === tableCount);

  return (
    <ViewStack>
      <PrepHero festival={festival} today={today} taskCount={tasks.length} similarSales={similarSales}>
        <TableTaskCard
          workspaceId={workspaceId}
          tableCount={tableCount}
          dailySales={dailySales.data}
          order={tasks.includes('tables') ? getOrder('tables') : null}
          onDismiss={() => dismissTask('tables')}
        />
      </PrepHero>
      {(tasks.includes('prices') || tasks.includes('menus')) && (
        <SplitRow>
          {tasks.includes('prices') && (
            <TaskCard
              order={getOrder('prices')}
              title={`다른 주점보다 비싼 메뉴가 ${expensiveMenus.length}개 있어요`}
              feature={FESTIVAL_PASS_FEATURE.MENU_PRICE}
              actionLabel="가격 비교하기"
              onAction={() => priceSectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
              onDismiss={() => dismissTask('prices')}
            >
              {expensiveMenus.slice(0, MAX_PRICE_TILES).map(({ productId, name, price, priceP25, priceP75 }) => (
                <MenuTile
                  key={productId}
                  name={name}
                  price={formatCurrency(price)}
                  caption={`보통 ${formatNumber(priceP25)}~${formatCurrency(priceP75)}`}
                  isAccent
                  imageUrl={products.find(({ id }) => id === productId)?.imageUrl}
                />
              ))}
            </TaskCard>
          )}
          {tasks.includes('menus') && (
            <TaskCard
              order={getOrder('menus')}
              title={`다른 주점 인기 메뉴가 ${newMenus.length}개 있어요`}
              feature={FESTIVAL_PASS_FEATURE.MENU_ADD}
              actionLabel="메뉴 추가하기"
              onAction={() => navigate(getAdminProductAddPath(workspaceId, PRODUCT_EDITOR_VALUE.SINGLE))}
              onDismiss={() => dismissTask('menus')}
            >
              {newMenus.map((menu) => (
                <MenuTile key={menu.name} name={menu.name} price={`보통 ${formatCurrency(menu.priceMedian)}`} caption={getQuantityShareLabel(menu)} />
              ))}
            </TaskCard>
          )}
        </SplitRow>
      )}
      <SplitRow ratio={DETAIL_ROW_RATIO}>
        <PriceSection ref={priceSectionRef}>
          <MenuPriceCard menus={menus} workspaceId={workspaceId} />
        </PriceSection>
        <SideColumn>
          {menuCount.median !== null && <MenuCountCard workspaceId={workspaceId} menuCount={menuCount.value} median={menuCount.median} />}
          <TableGrowthCard growth={dailySales.data.lastDayGrowth} />
        </SideColumn>
      </SplitRow>
    </ViewStack>
  );
}

export default PaidPrepView;
