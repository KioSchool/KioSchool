import { CUSTOMER_SCREEN_WIDTH_PX } from '@constants/layout';

export const WORKSPACE_INFO_FIELD = {
  NAME: 'NAME',
  IMAGE: 'IMAGE',
  DESCRIPTION: 'DESCRIPTION',
  NOTICE: 'NOTICE',
} as const;

export type WorkspaceInfoField = typeof WORKSPACE_INFO_FIELD[keyof typeof WORKSPACE_INFO_FIELD];

export const PREVIEW_DEVICE_WIDTH_PX = 340;
export const PREVIEW_DEVICE_HEIGHT_PX = 620;
export const PREVIEW_DEVICE_BORDER_PX = 1;
// 손님 폰 폭으로 그린 뒤 줄여야 줄이 바뀌는 자리가 실제 손님 화면과 같다.
export const PREVIEW_SCREEN_ZOOM = (PREVIEW_DEVICE_WIDTH_PX - PREVIEW_DEVICE_BORDER_PX * 2) / CUSTOMER_SCREEN_WIDTH_PX;

export const PREVIEW_EMPTY_TEXT = {
  NAME: '주점명을 쓰면 여기에 보여요',
  DESCRIPTION: '주점 설명을 쓰면 여기에 보여요',
  NOTICE: '공지 사항을 쓰면 여기에 보여요',
} as const;
