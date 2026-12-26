import { KeyboardEvent } from 'react';

// 입력칸에서 엔터를 누르면 브라우저가 폼을 제출한다. 파일 칸의 엔터는 파일 선택 창을 여는 키라 막지 않는다
export function preventEnterSubmit(event: KeyboardEvent<HTMLFormElement>) {
  if (event.key !== 'Enter' || !(event.target instanceof HTMLInputElement) || event.target.type === 'file') return;

  event.preventDefault();
}
