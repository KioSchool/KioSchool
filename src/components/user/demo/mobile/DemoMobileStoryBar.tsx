import styled from '@emotion/styled';
import { RiArrowLeftSLine, RiCloseLine } from '@remixicon/react';
import { Link } from 'react-router-dom';
import { DEMO_ACTION } from '@constants/analytics';
import { DEMO_MOBILE_SCENE_COUNT } from '@constants/data/demo/demoMobileScenes';
import { USER_ROUTES } from '@constants/routes';
import { LandingColor } from '@resources/colors';
import { DEMO_MOBILE_NARROW_SCREEN_QUERY, DEMO_MOBILE_SHORT_SCREEN_QUERY } from '@styles/demoMobileStyles';
import { rowFlex } from '@styles/flexStyles';
import { trackDemoAction } from '@utils/demo/demoAnalytics';

const CURRENT_DOT_WIDTH_PX = 18;
const DOT_WIDTH_PX = 6;

const getDotColor = (isReached: boolean, isDark: boolean) => {
  if (isReached) return LandingColor.ACCENT;
  if (isDark) return LandingColor.DARK_LINE;
  return LandingColor.LINE;
};

const Bar = styled.div<{ isDark: boolean }>`
  flex: none;
  height: 56px;
  padding: 0 6px 0 2px;
  gap: 12px;
  border-bottom: 1px solid ${({ isDark }) => (isDark ? LandingColor.DARK : LandingColor.LINE)};
  background: ${({ isDark }) => (isDark ? LandingColor.DARK : '#ffffff')};
  ${rowFlex({ align: 'center' })}

  ${DEMO_MOBILE_SHORT_SCREEN_QUERY} {
    height: 48px;
  }

  ${DEMO_MOBILE_NARROW_SCREEN_QUERY} {
    gap: 8px;
  }
`;

const BackButton = styled.button<{ isDark: boolean }>`
  flex: none;
  width: 44px;
  height: 44px;
  margin-right: -8px;
  padding: 0;
  border: 0;
  background: none;
  color: ${({ isDark }) => (isDark ? '#ffffff' : LandingColor.TEXT)};
  cursor: pointer;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const Dots = styled.div`
  flex: none;
  gap: 4px;
  ${rowFlex({ align: 'center' })}
`;

const Dot = styled.span<{ isCurrent: boolean; isReached: boolean; isDark: boolean }>`
  width: ${({ isCurrent }) => (isCurrent ? CURRENT_DOT_WIDTH_PX : DOT_WIDTH_PX)}px;
  height: 6px;
  border-radius: 3px;
  background: ${({ isReached, isDark }) => getDotColor(isReached, isDark)};
`;

const Title = styled.span<{ isDark: boolean }>`
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-size: 14px;
  font-weight: 700;
  color: ${({ isDark }) => (isDark ? '#ffffff' : LandingColor.TEXT)};
  white-space: nowrap;
  text-overflow: ellipsis;

  ${DEMO_MOBILE_NARROW_SCREEN_QUERY} {
    font-size: 13px;
  }
`;

const Kind = styled.span<{ isDark: boolean }>`
  flex: none;
  height: 26px;
  padding: 0 10px;
  border-radius: 13px;
  background: ${({ isDark }) => (isDark ? LandingColor.DARK_SURFACE : LandingColor.TINT)};
  font-size: 13px;
  font-weight: 700;
  color: ${({ isDark }) => (isDark ? '#ffffff' : LandingColor.ACCENT_TEXT)};
  ${rowFlex({ align: 'center' })}

  ${DEMO_MOBILE_NARROW_SCREEN_QUERY} {
    display: none;
  }
`;

const CloseLink = styled(Link)<{ isDark: boolean }>`
  flex: none;
  width: 44px;
  height: 44px;
  color: ${({ isDark }) => (isDark ? LandingColor.DARK_SUB_TEXT : LandingColor.CAPTION)};
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

interface DemoMobileStoryBarProps {
  sceneNumber: number;
  title: string;
  kind: string;
  isDark?: boolean;
  onBack: () => void;
}

function DemoMobileStoryBar({ sceneNumber, title, kind, isDark = false, onBack }: DemoMobileStoryBarProps) {
  const scenes = Array.from({ length: DEMO_MOBILE_SCENE_COUNT }, (_, index) => index + 1);

  return (
    <Bar isDark={isDark} data-demo-story-bar>
      <BackButton type="button" aria-label="이전 장면" isDark={isDark} onClick={onBack}>
        <RiArrowLeftSLine size={24} />
      </BackButton>
      <Dots role="img" aria-label={`${DEMO_MOBILE_SCENE_COUNT}장면 중 ${sceneNumber}번째`}>
        {scenes.map((scene) => (
          <Dot key={scene} isCurrent={scene === sceneNumber} isReached={scene <= sceneNumber} isDark={isDark} />
        ))}
      </Dots>
      <Title isDark={isDark}>{title}</Title>
      <Kind isDark={isDark} data-demo-story-kind>
        {kind}
      </Kind>
      <CloseLink to={USER_ROUTES.HOME} aria-label="체험 닫기" isDark={isDark} onClick={() => trackDemoAction(DEMO_ACTION.CLOSE, sceneNumber)}>
        <RiCloseLine size={22} />
      </CloseLink>
    </Bar>
  );
}

export default DemoMobileStoryBar;
