import styled from '@emotion/styled';
import { useAtomValue, useSetAtom } from 'jotai';
import { DEMO_ACTION } from '@constants/analytics';
import { DEMO_STEP, DEMO_STEPS } from '@constants/data/demo/demoSteps';
import OnboardingActionHighlight from '@components/admin/order/table-manage/common/OnboardingActionHighlight';
import LandingButton from '@components/user/landing/LandingButton';
import useDemoActionButton from '@hooks/user/useDemoActionButton';
import { demoStateAtom } from '@jotai/user/demoAtoms';
import { LandingColor } from '@resources/colors';
import { DEMO_STAGE_WIDTH } from '@styles/demoStyles';
import { LANDING_BUTTON_RADIUS_PX } from '@styles/landingButtonStyles';
import { trackDemoAction } from '@utils/demo/demoAnalytics';

const Container = styled.div`
  width: 100%;
  max-width: ${DEMO_STAGE_WIDTH}px;
  margin: 32px auto 0;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
`;

const BackCell = styled.div`
  justify-self: start;
`;

const NextCell = styled.div`
  justify-self: end;
`;

const Count = styled.span`
  font-size: 15px;
  font-weight: 600;
  color: ${LandingColor.CAPTION};
`;

function DemoActions() {
  const { step } = useAtomValue(demoStateAtom);
  const dispatch = useSetAtom(demoStateAtom);
  const { label, variant, handleClick } = useDemoActionButton();
  const canGoBack = step > DEMO_STEP.START;
  const isClosing = step === DEMO_STEP.CLOSING;

  const handleBackClick = () => {
    trackDemoAction(DEMO_ACTION.BACK, step);
    dispatch({ type: 'STEP_BACK', toStep: step - 1, now: Date.now() });
  };

  return (
    <Container>
      <BackCell>{canGoBack && <LandingButton label="이전 단계" variant="secondary" onClick={handleBackClick} />}</BackCell>
      <Count>
        {step} / {DEMO_STEPS.length}
      </Count>
      <NextCell>
        <OnboardingActionHighlight active={isClosing} borderRadius={LANDING_BUTTON_RADIUS_PX} showGuide={false}>
          <LandingButton label={label} variant={variant} onClick={handleClick} />
        </OnboardingActionHighlight>
      </NextCell>
    </Container>
  );
}

export default DemoActions;
