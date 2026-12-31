import { ChangeEvent, MouseEvent, ReactNode, useEffect, useRef } from 'react';
import styled from '@emotion/styled';
import { GA_EVENT } from '@constants/analytics';
import { trackEvent } from '@utils/analytics';

const Container = styled.div``;

interface FeatureUseBoundaryProps {
  workspaceId: number;
  children: ReactNode;
}

/** 산 화면을 본 것과 산 기능을 쓴 것을 센다. 단추를 누르거나 값을 바꿨을 때만 세고, 한 번 들어와서 여러 번 써도 한 번만 보낸다 */
function FeatureUseBoundary({ workspaceId, children }: FeatureUseBoundaryProps) {
  const sentFeaturesRef = useRef(new Set<string>());

  useEffect(() => {
    trackEvent(GA_EVENT.FESTIVAL_PASS_ISSUED_VIEW, { workspace_id: workspaceId });
  }, [workspaceId]);

  const trackFeature = (element: Element) => {
    const feature = element.closest<HTMLElement>('[data-pass-feature]')?.dataset.passFeature;
    if (!feature || sentFeaturesRef.current.has(feature)) return;

    sentFeaturesRef.current.add(feature);
    trackEvent(GA_EVENT.FESTIVAL_PASS_FEATURE_USE, { workspace_id: workspaceId, feature });
  };

  const handleClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    const button = (event.target as Element).closest('button, a');
    if (button) trackFeature(button);
  };

  const handleChangeCapture = (event: ChangeEvent<HTMLDivElement>) => trackFeature(event.target);

  return (
    <Container onClickCapture={handleClickCapture} onChangeCapture={handleChangeCapture}>
      {children}
    </Container>
  );
}

export default FeatureUseBoundary;
