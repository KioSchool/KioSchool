import { css } from '@emotion/react';

// 터치 기기는 탭이 곧 클릭이라 테이블을 선택하려다 세션을 열기 쉽다. hover가 되는 기기에서만 버튼을 드러낸다
export const quickStartReveal = css`
  &:focus-within [data-role='quick-start'] {
    opacity: 1;
    pointer-events: auto;
  }

  &:focus-within [data-role='status'] {
    opacity: 0;
  }

  @media (hover: hover) {
    &:hover [data-role='quick-start'] {
      opacity: 1;
      pointer-events: auto;
    }

    &:hover [data-role='status'] {
      opacity: 0;
    }
  }
`;
