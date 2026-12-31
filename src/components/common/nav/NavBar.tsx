import { useState } from 'react';
import styled from '@emotion/styled';
import { Link, useLocation, useParams } from 'react-router-dom';
import { useAtom, useAtomValue } from 'jotai';
import { RiMenuFill } from '@remixicon/react';
import { rowFlex } from '@styles/flexStyles';
import { mobileMediaQuery } from '@styles/globalStyles';
import { navBarLabelStyle } from '@styles/navBarStyles';
import { expandButtonStyle } from '@styles/buttonStyles';
import { USER_ROUTES } from '@constants/routes';
import { adminUserAtom } from '@jotai/admin/atoms';
import { isFestivalPassOpen } from '@utils/festivalPassStatus';
import FestivalPassNavBadge from '@components/admin/festival-pass/layout/FestivalPassNavBadge';
import { sideNavIsOpenAtom } from '@jotai/atoms';
import { adminNavData } from '@constants/data/adminNavData';
import { superAdminNavData } from '@constants/data/superAdminNavData';
import kioLogo from '@resources/image/kioLogo.png';
import AuthenticationButton from '@components/user/AuthenticationButton';
import { Color } from '@resources/colors';
import MobileNav from './MobileNav';
import SideNav from './SideNav';

const NavContainer = styled.div<{ useBackground: boolean }>`
  z-index: 1005;
  width: 100%;
  flex-wrap: wrap;
  top: 0;
  left: 0;
  position: fixed;
  padding: 20px 40px;
  box-sizing: border-box;
  background: ${(props) => (props.useBackground ? 'rgba(255, 255, 255, 0.95)' : 'transparent')};
  border-bottom: 1px solid ${Color.BORDER_GREY};
  user-select: none;
  ${rowFlex({ justify: 'center' })};

  ${mobileMediaQuery} {
    padding: 16px 20px;
  }
`;

const LeftSection = styled.div`
  gap: 38px;
  margin-right: auto;
  ${rowFlex({ justify: 'center', align: 'center' })};

  ${mobileMediaQuery} {
    gap: 16px;
  }
`;

const LogoLink = styled(Link)`
  ${rowFlex({ justify: 'center', align: 'center' })};
`;

const LogoImage = styled.img`
  width: 43px;
  height: 21px;
`;

const AdminHamburgerButton = styled(RiMenuFill)`
  ${expandButtonStyle}
`;

const NavLinkContainer = styled.div`
  flex-wrap: wrap;
  gap: 40px;
  ${rowFlex()};

  ${mobileMediaQuery} {
    display: none;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  margin: -4px;
  color: #3c3530;

  ${mobileMediaQuery} {
    ${rowFlex({ justify: 'center', align: 'center' })};
  }
`;

export const NavLinkItem = styled(Link)`
  ${navBarLabelStyle}
`;

const Wrapper = styled.div`
  display: contents;
`;

interface NavBarProps {
  useBackground?: boolean;
}

function NavBar({ useBackground = false }: NavBarProps) {
  const location = useLocation();
  const { workspaceId } = useParams<{ workspaceId: string }>();
  const [isSideNavOpen, setIsSideNavOpen] = useAtom(sideNavIsOpenAtom);
  const user = useAtomValue(adminUserAtom);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isSuperAdmin = location.pathname.startsWith('/super-admin');
  const isAdminWorkspace = location.pathname.startsWith('/admin/workspace/');
  const isShowHamburger = isAdminWorkspace || isSuperAdmin;

  const sideNavConfig = isSuperAdmin
    ? { navData: superAdminNavData, pathPrefix: '/super-admin' }
    : {
        navData: adminNavData.filter(({ requiresFestivalPassApi }) => !requiresFestivalPassApi || isFestivalPassOpen(user)),
        pathPrefix: `/admin/workspace/${workspaceId}`,
      };

  const handleHamburgerClick = () => {
    setIsSideNavOpen((prev) => !prev);
  };

  return (
    <Wrapper>
      <NavContainer useBackground={useBackground} className={'nav-container'}>
        <LeftSection>
          {isShowHamburger && <AdminHamburgerButton className={'hamburger-button'} onClick={handleHamburgerClick} />}
          <LogoLink to={USER_ROUTES.HOME}>
            <LogoImage src={kioLogo} alt="키오스쿨" />
          </LogoLink>
        </LeftSection>

        <NavLinkContainer className={'nav-link-container'}>
          <NavLinkItem to={USER_ROUTES.INFO} className={'nav-link-item'}>
            키오스쿨 소개
          </NavLinkItem>
          <NavLinkItem to={USER_ROUTES.CONTACT} className={'nav-link-item'}>
            문의하기
          </NavLinkItem>
          <AuthenticationButton />
          {isAdminWorkspace && workspaceId && <FestivalPassNavBadge workspaceId={workspaceId} />}
        </NavLinkContainer>

        {!isShowHamburger && (
          <MobileMenuButton type="button" aria-label="메뉴 열기" onClick={() => setIsMobileMenuOpen(true)}>
            <RiMenuFill size={24} />
          </MobileMenuButton>
        )}
      </NavContainer>

      {!isShowHamburger && <MobileNav isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />}
      {isShowHamburger && <SideNav isOpen={isSideNavOpen} {...sideNavConfig} />}
    </Wrapper>
  );
}

export default NavBar;
