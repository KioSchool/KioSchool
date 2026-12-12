import { useRef, useState } from 'react';
import styled from '@emotion/styled';
import { useAtomValue } from 'jotai';
import { PaymentMethod } from '@@types/index';
import { DEMO_GUEST_HINTS, DEMO_GUEST_STRIP_TITLE, getDemoGuestHintKey } from '@constants/data/demo/demoMobileScenes';
import DemoGuestScreen from '@components/user/demo/guest/DemoGuestScreen';
import { demoStateAtom } from '@jotai/user/demoAtoms';
import { LandingColor } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import { getDemoTextValues } from '@utils/demo/demoText';
import DemoMobileStoryBar from './DemoMobileStoryBar';
import DemoMobileTip from './DemoMobileTip';

const Container = styled.div`
  flex: 1;
  min-height: 0;
  background: #ffffff;
  ${colFlex()}
`;

const BenefitLine = styled.p`
  flex: none;
  margin: 0;
  padding: 10px 20px;
  background: ${LandingColor.TINT};
  font-size: 14px;
  line-height: 1.5;
  color: ${LandingColor.SUB_TEXT};
  word-break: keep-all;
`;

// transform은 손님 화면 안에서 position: fixed로 뜨는 창(알림 등)을 이 안에 가두기 위한 것
const Screen = styled.div`
  position: relative;
  flex: 1;
  min-height: 0;
  overflow: hidden;
  transform: translateZ(0);
`;

interface DemoMobileGuestSceneProps {
  sceneNumber: number;
  onBack: () => void;
}

function DemoMobileGuestScene({ sceneNumber, onBack }: DemoMobileGuestSceneProps) {
  const state = useAtomValue(demoStateAtom);
  const [payMethod, setPayMethod] = useState<PaymentMethod | null>(null);
  const [hasCustomerName, setHasCustomerName] = useState(false);
  const screenRef = useRef<HTMLDivElement>(null);
  const hint =
    DEMO_GUEST_HINTS[
      getDemoGuestHintKey({ guestScreen: state.guestScreen, hasBasket: state.basket.length > 0, hasPayMethod: payMethod !== null, hasCustomerName })
    ];

  return (
    <Container>
      <DemoMobileStoryBar sceneNumber={sceneNumber} title={DEMO_GUEST_STRIP_TITLE[sceneNumber]} kind="직접" onBack={onBack} />
      <BenefitLine>{hint.line}</BenefitLine>
      <Screen ref={screenRef} data-demo-device="guest">
        <DemoGuestScreen onPayMethodChange={setPayMethod} onCustomerNameChange={setHasCustomerName} />
      </Screen>
      {hint.tip && <DemoMobileTip tip={hint.tip} values={getDemoTextValues(state)} rootRef={screenRef} boundsRef={screenRef} revealsTarget />}
    </Container>
  );
}

export default DemoMobileGuestScene;
