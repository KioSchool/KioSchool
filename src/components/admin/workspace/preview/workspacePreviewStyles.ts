import { css } from '@emotion/react';
import { Color } from '@resources/colors';

const HIGHLIGHT_WIDTH_PX = 2;
const HIGHLIGHT_RADIUS_PX = 8;

// 손님 화면 글은 폰 폭 끝까지 줄이 차므로, 테두리를 바깥에 그리면 폰 밖으로 잘린다.
export const previewHighlightStyle = (highlighted: boolean) =>
  highlighted &&
  css`
    outline: ${HIGHLIGHT_WIDTH_PX}px solid ${Color.KIO_ORANGE};
    outline-offset: -${HIGHLIGHT_WIDTH_PX}px;
    border-radius: ${HIGHLIGHT_RADIUS_PX}px;
  `;
