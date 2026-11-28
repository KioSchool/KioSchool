import styled from '@emotion/styled';
import { match } from 'ts-pattern';
import { DemoAdminPage } from '@constants/data/demo/demoSteps';
import DemoAdminToasts from '@components/user/demo/admin/DemoAdminToasts';
import DemoAdminOrdersPage from '@components/user/demo/admin/orders/DemoAdminOrdersPage';
import DemoOrderDetailModal from '@components/user/demo/admin/orders/DemoOrderDetailModal';
import DemoAdminStatsPage from '@components/user/demo/admin/stats/DemoAdminStatsPage';
import useDemoLinkBlock from '@hooks/user/useDemoLinkBlock';
import { Color } from '@resources/colors';
import DemoMobileTablePage from './DemoMobileTablePage';

// 토스트는 폰 폭(100vw)에 맞춰 뜨는데 재생 화면 틀은 그보다 좁아 양옆이 잘리므로 틀 안쪽 폭으로 줄인다
const Screen = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: ${Color.WHITE};
  color: ${Color.TEXT_DEFAULT};

  .Toastify__toast-container {
    left: 8px;
    right: 8px;
    width: auto;
  }
`;

const Scroll = styled.div`
  height: 100%;
  padding: 12px 16px 24px;
  overflow-y: auto;
`;

interface DemoMobileAdminScreenProps {
  page: DemoAdminPage;
}

// 폰 재생 장면은 장면마다 한 화면만 보여 주므로 단계가 넘어가도(서빙 완료 → 테이블 관리 등) 정해 준 화면에 머문다
function DemoMobileAdminScreen({ page }: DemoMobileAdminScreenProps) {
  const handleLinkClick = useDemoLinkBlock();

  return (
    <Screen data-admin-page={page} onClickCapture={handleLinkClick}>
      {match(page)
        .with('table', () => <DemoMobileTablePage />)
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
