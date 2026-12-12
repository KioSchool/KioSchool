import styled from '@emotion/styled';
import { match } from 'ts-pattern';
import { Table } from '@@types/index';
import { DemoAdminPage } from '@constants/data/demo/demoSteps';
import DemoAdminToasts from '@components/user/demo/admin/DemoAdminToasts';
import DemoAdminOrdersPage from '@components/user/demo/admin/orders/DemoAdminOrdersPage';
import DemoOrderDetailModal from '@components/user/demo/admin/orders/DemoOrderDetailModal';
import DemoAdminStatsPage from '@components/user/demo/admin/stats/DemoAdminStatsPage';
import useDemoLinkBlock from '@hooks/user/useDemoLinkBlock';
import { Color } from '@resources/colors';
import DemoMobileTablePage from './DemoMobileTablePage';

// 재생 장면에서는 자막이 동작을 설명하므로, 되돌리기 토스트가 좁은 화면을 몇 초씩 가리지 않게 숨긴다
const Screen = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: ${Color.WHITE};
  color: ${Color.TEXT_DEFAULT};

  .Toastify__toast-container {
    display: none;
  }
`;

const Scroll = styled.div`
  height: 100%;
  padding: 12px 16px 24px;
  overflow-y: auto;
`;

interface DemoMobileAdminScreenProps {
  page: DemoAdminPage;
  heldTables?: Table[];
}

// 폰 재생 장면은 장면마다 한 화면만 보여 주므로 단계가 넘어가도(서빙 완료 → 테이블 관리 등) 정해 준 화면에 머문다
function DemoMobileAdminScreen({ page, heldTables }: DemoMobileAdminScreenProps) {
  const handleLinkClick = useDemoLinkBlock();

  return (
    <Screen data-admin-page={page} onClickCapture={handleLinkClick}>
      {match(page)
        .with('table', () => <DemoMobileTablePage heldTables={heldTables} />)
        .with('orders', () => (
          <Scroll data-demo-admin-scroll>
            <DemoAdminOrdersPage isMobile={true} />
          </Scroll>
        ))
        .with('stats', () => (
          <Scroll data-demo-admin-scroll>
            <DemoAdminStatsPage isMobile={true} />
          </Scroll>
        ))
        .exhaustive()}
      <DemoOrderDetailModal isMobile={true} />
      <DemoAdminToasts />
    </Screen>
  );
}

export default DemoMobileAdminScreen;
