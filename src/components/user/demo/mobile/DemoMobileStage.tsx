import { MouseEvent, useEffect, useRef, useState } from 'react';
import styled from '@emotion/styled';
import { useAtomValue, useSetAtom } from 'jotai';
import { toast } from 'react-toastify';
import { match } from 'ts-pattern';
import { DEMO_ACTION } from '@constants/analytics';
import {
  DEMO_PLAY_SCENES,
  DemoPlayScene,
  getDemoMobilePreviousScene,
  getDemoPlayScene,
  getDemoPlaySceneNumberForStep,
} from '@constants/data/demo/demoMobileScenes';
import { getDemoNoticeToastId } from '@constants/data/demo/demoNotices';
import { DEMO_STEP } from '@constants/data/demo/demoSteps';
import { demoStateAtom } from '@jotai/user/demoAtoms';
import { colFlex } from '@styles/flexStyles';
import { markDemoSkip, recordDemoTap, trackDemoAction } from '@utils/demo/demoAnalytics';
import DemoMobileBridgeSheet from './DemoMobileBridgeSheet';
import DemoMobileGuestScene from './DemoMobileGuestScene';
import DemoMobileIntro from './DemoMobileIntro';
import DemoMobilePlayScene from './DemoMobilePlayScene';

type StageView = 'intro' | 'guest' | 'play';

const FIRST_PLAY_SCENE_NUMBER = DEMO_PLAY_SCENES[0].sceneNumber;
const LAST_PLAY_SCENE_NUMBER = DEMO_PLAY_SCENES[DEMO_PLAY_SCENES.length - 1].sceneNumber;

const Container = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  overflow: hidden;
  background: #ffffff;
  ${colFlex()}
`;

const getGuestSceneNumber = (step: number) => {
  if (step >= DEMO_STEP.PAY) return 2;
  return 1;
};

const getStageView = (step: number, playScene: DemoPlayScene | undefined): StageView => {
  if (playScene) return 'play';
  if (step <= DEMO_STEP.START) return 'intro';
  return 'guest';
};

/**
 * 폰 체험은 손님 주문·송금(2·3단계)만 직접 누르고, 운영진 쪽(4~8단계)은 장면별로 실제 화면이 저절로 움직이는 것을 보여 준다.
 * 사용 시작(1단계)은 처음 화면의 시작 버튼이 대신한다. 재생 장면은 끝나도 저절로 넘어가지 않고 '다음 장면'을 기다린다.
 */
function DemoMobileStage() {
  const state = useAtomValue(demoStateAtom);
  const dispatch = useSetAtom(demoStateAtom);
  const [playSceneNumber, setPlaySceneNumber] = useState(() => getDemoPlaySceneNumberForStep(state.step));
  const [isBridgeOpen, setIsBridgeOpen] = useState(false);
  const lastRef = useRef({ startedAt: state.startedAt, step: state.step });
  const hasAlignedRef = useRef(false);
  const playScene = playSceneNumber === null ? undefined : getDemoPlayScene(playSceneNumber);

  // 재생 장면 중간 단계(5·7단계) 주소로 들어오면 처음 한 번만 그 장면 첫 단계부터 다시 돌린다
  useEffect(() => {
    if (hasAlignedRef.current) return;
    hasAlignedRef.current = true;
    if (!playScene || state.step === playScene.startStep) return;
    dispatch({ type: 'RESTART', now: Date.now(), step: playScene.startStep });
  }, [playScene, state.step, dispatch]);

  useEffect(() => {
    const last = lastRef.current;
    lastRef.current = { startedAt: state.startedAt, step: state.step };
    if (last.startedAt !== state.startedAt) {
      setPlaySceneNumber(getDemoPlaySceneNumberForStep(state.step));
      setIsBridgeOpen(false);
      return;
    }
    if (playSceneNumber === null && last.step < DEMO_STEP.PAYMENT_CHECK && state.step >= DEMO_STEP.PAYMENT_CHECK) setIsBridgeOpen(true);
  }, [state.startedAt, state.step, playSceneNumber]);

  // 재생 장면이 대신 누르는 클릭(isTrusted가 false)은 방문자 탭으로 세지 않는다
  const handleTapCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (event.nativeEvent.isTrusted) recordDemoTap();
  };

  const handleStart = () => {
    trackDemoAction(DEMO_ACTION.INTRO_START, state.step);
    dispatch({ type: 'DO_FOR_ME', now: Date.now() });
  };

  // 송금 뒤 뜬 알림('송금 앱은 열리지 않아요')이 재생 장면 위 띠를 가리지 않게 넘어갈 때 닫는다
  const handleContinue = () => {
    if (state.notice) toast.dismiss(getDemoNoticeToastId(state.notice.id));
    trackDemoAction(DEMO_ACTION.CONTINUE, state.step);
    setIsBridgeOpen(false);
    setPlaySceneNumber(FIRST_PLAY_SCENE_NUMBER);
  };

  const handleNext = (scene: DemoPlayScene, isDone: boolean) => {
    if (!isDone) {
      markDemoSkip();
      trackDemoAction(DEMO_ACTION.SKIP, state.step);
    }
    dispatch({ type: 'FAST_FORWARD', toStep: scene.endStep, now: Date.now() });
    if (scene.sceneNumber === LAST_PLAY_SCENE_NUMBER) {
      dispatch({ type: 'DO_FOR_ME', now: Date.now() });
      return;
    }
    setPlaySceneNumber(scene.sceneNumber + 1);
  };

  // 앞 장면의 처음 상태로 돌린다. 재생 장면 번호는 이 화면이 들고 있어서 단계와 함께 맞춘다
  const handleBack = (sceneNumber: number) => {
    const previous = getDemoMobilePreviousScene(sceneNumber);
    if (state.notice) toast.dismiss(getDemoNoticeToastId(state.notice.id));
    trackDemoAction(DEMO_ACTION.BACK, state.step);
    dispatch({ type: 'STEP_BACK', toStep: previous.step, now: Date.now() });
    setPlaySceneNumber(previous.playSceneNumber);
    setIsBridgeOpen(false);
  };

  return (
    <Container onClickCapture={handleTapCapture}>
      {match(getStageView(state.step, playScene))
        .with(
          'play',
          () =>
            playScene && (
              <DemoMobilePlayScene
                key={`${playScene.sceneNumber}-${state.startedAt}`}
                scene={playScene}
                onNext={handleNext}
                onBack={() => handleBack(playScene.sceneNumber)}
              />
            ),
        )
        .with('intro', () => <DemoMobileIntro onStart={handleStart} />)
        .with('guest', () => <DemoMobileGuestScene sceneNumber={getGuestSceneNumber(state.step)} onBack={() => handleBack(getGuestSceneNumber(state.step))} />)
        .exhaustive()}
      {isBridgeOpen && <DemoMobileBridgeSheet onContinue={handleContinue} />}
    </Container>
  );
}

export default DemoMobileStage;
