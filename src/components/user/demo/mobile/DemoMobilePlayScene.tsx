import { useRef, useState } from 'react';
import styled from '@emotion/styled';
import { RiMacbookLine, RiRestartLine, RiSmartphoneLine } from '@remixicon/react';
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
import { demoMobileGhostOnDarkButtonStyle, demoMobilePrimaryButtonStyle } from '@styles/demoMobileStyles';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { trackDemoAction } from '@utils/demo/demoAnalytics';
import { fillDemoText, getDemoTextValues } from '@utils/demo/demoText';
import DemoMobileAdminScreen from './DemoMobileAdminScreen';
import DemoMobileHeadline from './DemoMobileHeadline';
import DemoMobilePlayBar from './DemoMobilePlayBar';
import DemoMobileStoryBar from './DemoMobileStoryBar';
import DemoMobileTip from './DemoMobileTip';

const CAPTION_LINES = 2;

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
`;

const ScreenLabel = styled.div`
  flex: none;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
  color: ${LandingColor.DARK_SUB_TEXT};
  ${rowFlex({ align: 'center' })}
`;

// 운영진·손님 화면을 저절로 움직이는 동안 손가락으로 건드리지 못하게 막는다. transform은 주문 상세·확인 창(position: fixed)을 이 안에 가두기 위한 것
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
}

function DemoMobilePlayScene({ scene, onNext }: DemoMobilePlaySceneProps) {
  const state = useAtomValue(demoStateAtom);
  const dispatch = useSetAtom(demoStateAtom);
  const [snapshot] = useState(state);
  const [runId, setRunId] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);
  const adminRef = useRef<HTMLDivElement>(null);
  const guestRef = useRef<HTMLDivElement>(null);
  const { cut, isDone } = useDemoAutoplay(scene, boxRef, runId);
  const values = getDemoTextValues(state);
  const isGuestCut = cut.device === 'guest';
  const screen = match(cut.device)
    .with('guest', () => ({ icon: <RiSmartphoneLine size={14} />, label: `손님 폰 · ${DEMO_TABLE_NUMBER}번 테이블` }))
    .with('admin', () => ({ icon: <RiMacbookLine size={14} />, label: `운영진 노트북 · ${DEMO_ADMIN_PAGE_SHORT_LABEL[scene.adminPage]}` }))
    .exhaustive();

  const handleReplay = () => {
    trackDemoAction(DEMO_ACTION.REPLAY, state.step);
    dispatch({ type: 'RESTORE', snapshot });
    setRunId((id) => id + 1);
  };

  return (
    <Container>
      <DemoMobileStoryBar sceneNumber={scene.sceneNumber} title={cut.stripTitle} kind="보기" isDark />
      <Body>
        <DemoMobileHeadline
          titleLines={scene.titleLines}
          description={fillDemoText(cut.caption, values)}
          titleSize={26}
          isDark
          reservedDescriptionLines={CAPTION_LINES}
        />
        <ScreenLabel>
          {screen.icon}
          {screen.label}
        </ScreenLabel>
        <ScreenBox ref={boxRef} data-demo-play-screen>
          <ScreenLayer key={`admin-${runId}`} ref={adminRef} isActive={!isGuestCut} data-demo-device="admin">
            <DemoMobileAdminScreen page={scene.adminPage} />
          </ScreenLayer>
          <ScreenLayer key={`guest-${runId}`} ref={guestRef} isActive={isGuestCut} data-demo-device="guest">
            <DemoGuestScreen />
          </ScreenLayer>
        </ScreenBox>
        <DemoMobilePlayBar key={runId} durationMs={scene.durationMs} />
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
