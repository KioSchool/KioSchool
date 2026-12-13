import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';
import { rowFlex } from '@styles/flexStyles';
import LoadingDots from './LoadingDots';

const FADE_IN_SECONDS = 0.15;

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const Container = styled.div`
  position: fixed;
  inset: 0;
  animation: ${fadeIn} ${FADE_IN_SECONDS}s ease-out;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

// 전역 로딩 덮개는 1초를 기다리고 사라질 때 새 화면 위에 남는다. Suspense가 이전 화면을 지운 빈 화면에는 바로 띄우고 새 화면과 함께 사라지게 직접 그린다
function PageLoadingFallback() {
  return (
    <Container>
      <LoadingDots />
    </Container>
  );
}

export default PageLoadingFallback;
