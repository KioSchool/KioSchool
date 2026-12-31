import styled from '@emotion/styled';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import { mobileMediaQuery } from '@styles/globalStyles';
import { PASS_ADMIN_TAB, PassAdminTab } from '@utils/festivalPassAdmin';

const Container = styled.nav`
  gap: 8px;
  flex-wrap: wrap;
  ${rowFlex({ align: 'center' })}
`;

const TabButton = styled.button<{ isActive: boolean }>`
  padding: 6px 16px;
  border: 1.5px solid ${({ isActive }) => (isActive ? Color.KIO_ORANGE : Color.HEAVY_GREY)};
  border-radius: 20px;
  background: ${({ isActive }) => (isActive ? Color.KIO_ORANGE_FAINT : Color.WHITE)};
  color: ${({ isActive }) => (isActive ? Color.KIO_ORANGE_DARK : Color.GREY)};
  font-size: 14px;
  font-weight: ${({ isActive }) => (isActive ? 600 : 400)};
  cursor: pointer;
`;

// PC에서는 지난 기록이 입금 확인 아래에 함께 나온다
const MobileTabButton = styled(TabButton)`
  display: none;

  ${mobileMediaQuery} {
    display: block;
  }
`;

interface PassAdminTabsProps {
  tab: PassAdminTab;
  pendingCount: number;
  onChange: (tab: PassAdminTab) => void;
}

function PassAdminTabs({ tab, pendingCount, onChange }: PassAdminTabsProps) {
  const getTabProps = (value: PassAdminTab) => ({
    type: 'button' as const,
    isActive: tab === value,
    'aria-current': tab === value,
    onClick: () => onChange(value),
  });

  return (
    <Container aria-label="축제 패스 관리">
      <TabButton {...getTabProps(PASS_ADMIN_TAB.DEPOSIT)}>입금 확인 {pendingCount}</TabButton>
      <MobileTabButton {...getTabProps(PASS_ADMIN_TAB.HISTORY)}>지난 기록</MobileTabButton>
      <TabButton {...getTabProps(PASS_ADMIN_TAB.SEASON)}>시즌 관리</TabButton>
    </Container>
  );
}

export default PassAdminTabs;
