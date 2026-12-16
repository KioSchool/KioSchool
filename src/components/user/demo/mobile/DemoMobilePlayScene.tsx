import { useEffect, useRef, useState } from 'react';
import styled from '@emotion/styled';
import { RiMacbookLine, RiRestartLine, RiSmartphoneLine } from '@remixicon/react';
import { motion, useMotionValue } from 'framer-motion';
import { useAtomValue, useSetAtom } from 'jotai';
import { match } from 'ts-pattern';
import { DEMO_ACTION } from '@constants/analytics';
import { DemoPlayScene } from '@constants/data/demo/demoMobileScenes';
import { DEMO_TABLE_NUMBER } from '@constants/data/demo/demoSeed';
import { DEMO_ADMIN_PAGE_SHORT_LABEL } from '@constants/data/demo/demoSteps';
import DemoGuestScreen from '@components/user/demo/guest/DemoGuestScreen';
import useDemoAutoplay from '@hooks/user/useDemoAutoplay';
import { demoStateAtom } from '@jotai/user/demoAtoms';
import { LandingColor } from '@resources/colors';
import { DEMO_MOBILE_SHORT_SCREEN_QUERY, demoMobileGhostOnDarkButtonStyle, demoMobilePrimaryButtonStyle } from '@styles/demoMobileStyles';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { trackDemoAction } from '@utils/demo/demoAnalytics';
import { fillDemoText, getDemoTextValues } from '@utils/demo/demoText';
import DemoMobileAdminScreen from './DemoMobileAdminScreen';
import DemoMobileHeadline from './DemoMobileHeadline';
import DemoMobilePlayBar from './DemoMobilePlayBar';
import DemoMobileStoryBar from './DemoMobileStoryBar';
import DemoMobileSubtitle from './DemoMobileSubtitle';
import DemoMobileTip from './DemoMobileTip';

// 운영진·손님 화면은 390폭 폰(화면 350×460)에서 맞춰 둔 배치라, 화면이 그보다 작으면 이 크기로 그린 뒤 통째로 줄인다
const DESIGN_SCREEN_WIDTH_PX = 350;
const DESIGN_SCREEN_HEIGHT_PX = 460;

const Container = styled.div`
  flex: 1;
  min-height: 0;
  background: ${LandingColor.DARK};
  ${colFlex()}
`;

const Body = styled.div`
  flex: 1;
  min-height: 0;
  padding: 16px 20px 20px;
  gap: 14px;
  ${colFlex()}

  ${DEMO_MOBILE_SHORT_SCREEN_QUERY} {
    padding: 12px 16px 14px;
    gap: 10px;
  }
`;

const ScreenLabel = styled.div`
  flex: none;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
  color: ${LandingColor.DARK_SUB_TEXT};
  ${rowFlex({ align: 'center' })}
`;

// 저절로 움직이는 동안 손가락으로 건드리지 못하게 막는다. transform은 주문 상세·확인 창(position: fixed)을 이 안에 가두기 위한 것(줄이지 않을 때는 아래 캔버스 transform이 빠진다)
const ScreenBox = styled.div`
  position: relative;
  flex: 1;
  min-height: 0;
  overflow: hidden;
  border-radius: 16px;
  background: #ffffff;
  transform: translateZ(0);
  pointer-events: none;
`;

// z-index로 화면 속 창(주문 상세·확인 창의 어두운 막)을 이 층 안에 묶어, 그 위에 뜨는 자막이 가려지지 않게 한다
const ScreenCanvas = styled(motion.div)`
  position: absolute;
  left: 0;
  top: 0;
  z-index: 0;
`;

const ScreenLayer = styled.div<{ isActive: boolean }>`
  position: absolute;
  inset: 0;
  visibility: ${({ isActive }) => (isActive ? 'visible' : 'hidden')};
`;

const Buttons = styled.div`
  flex: none;
  gap: 8px;
  ${rowFlex()}
`;

const ReplayButton = styled.button`
  ${demoMobileGhostOnDarkButtonStyle}
  flex: 1;
  gap: 4px;
`;

const NextButton = styled.button`
  ${demoMobilePrimaryButtonStyle}
  flex: 2;
`;

interface DemoMobilePlaySceneProps {
  scene: DemoPlayScene;
  onNext: (scene: DemoPlayScene, isDone: boolean) => void;
  onBack: () => void;
}

function DemoMobilePlayScene({ scene, onNext, onBack }: DemoMobilePlaySceneProps) {
  const state = useAtomValue(demoStateAtom);
  const dispatch = useSetAtom(demoStateAtom);
  const [snapshot] = useState(state);
  const [runId, setRunId] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);
  const adminRef = useRef<HTMLDivElement>(null);
  const guestRef = useRef<HTMLDivElement>(null);
  const canvasScale = useMotionValue(1);
  const canvasWidth = useMotionValue(DESIGN_SCREEN_WIDTH_PX);
  const canvasHeight = useMotionValue(DESIGN_SCREEN_HEIGHT_PX);
  const canvasOrigin = useMotionValue(0);
  const { cut, isDone, isPaused, togglePause, progress, elapsedSeconds } = useDemoAutoplay(scene, boxRef, runId);
  const values = getDemoTextValues(state);
  const isGuestCut = cut.device === 'guest';
  const screen = match(cut.device)
    .with('guest', () => ({ icon: <RiSmartphoneLine size={14} />, label: `손님 폰 · ${DEMO_TABLE_NUMBER}번 테이블` }))
    .with('admin', () => ({ icon: <RiMacbookLine size={14} />, label: `운영진 노트북 · ${DEMO_ADMIN_PAGE_SHORT_LABEL[scene.adminPage]}` }))
    .exhaustive();

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return undefined;
    const fit = () => {
      const { width, height } = box.getBoundingClientRect();
      const scale = Math.min(1, width / DESIGN_SCREEN_WIDTH_PX, height / DESIGN_SCREEN_HEIGHT_PX);
      canvasScale.set(scale);
      canvasWidth.set(width / scale);
      canvasHeight.set(height / scale);
    };
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    fit();
    return () => observer.disconnect();
  }, [canvasScale, canvasWidth, canvasHeight]);

  const handleReplay = () => {
    trackDemoAction(DEMO_ACTION.REPLAY, state.step);
    dispatch({ type: 'RESTORE', snapshot });
    setRunId((id) => id + 1);
  };

  return (
    <Container>
      <DemoMobileStoryBar sceneNumber={scene.sceneNumber} title={cut.stripTitle} kind="보기" isDark onBack={onBack} />
      <Body>
        <DemoMobileHeadline titleLines={scene.titleLines} titleSize={26} isDark />
        <ScreenLabel>
          {screen.icon}
          {screen.label}
        </ScreenLabel>
        <ScreenBox ref={boxRef} data-demo-play-screen>
          <ScreenCanvas style={{ scale: canvasScale, width: canvasWidth, height: canvasHeight, originX: canvasOrigin, originY: canvasOrigin }}>
            <ScreenLayer key={`admin-${runId}`} ref={adminRef} isActive={!isGuestCut} data-demo-device="admin">
              <DemoMobileAdminScreen page={scene.adminPage} heldTables={snapshot.tables} />
            </ScreenLayer>
            <ScreenLayer key={`guest-${runId}`} ref={guestRef} isActive={isGuestCut} data-demo-device="guest">
              <DemoGuestScreen />
            </ScreenLayer>
          </ScreenCanvas>
          <DemoMobileSubtitle text={fillDemoText(cut.caption, values)} tip={cut.tip} rootRef={isGuestCut ? guestRef : adminRef} boundsRef={boxRef} />
        </ScreenBox>
        <DemoMobilePlayBar
          progress={progress}
          elapsedSeconds={elapsedSeconds}
          durationMs={scene.durationMs}
          isPaused={isPaused}
          isDone={isDone}
          onTogglePause={togglePause}
        />
        <Buttons>
          <ReplayButton type="button" onClick={handleReplay}>
            <RiRestartLine size={16} />
            다시 보기
          </ReplayButton>
          <NextButton type="button" onClick={() => onNext(scene, isDone)}>
            {scene.nextLabel}
          </NextButton>
        </Buttons>
      </Body>
      {cut.tip && <DemoMobileTip tip={cut.tip} values={values} rootRef={isGuestCut ? guestRef : adminRef} boundsRef={boxRef} />}
    </Container>
  );
}

export default DemoMobilePlayScene;
