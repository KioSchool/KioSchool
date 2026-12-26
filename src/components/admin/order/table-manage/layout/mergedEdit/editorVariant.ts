export const EDITOR_VARIANT = {
  SPLIT: 'SPLIT',
  MERGED: 'MERGED',
} as const;

export type EditorVariant = typeof EDITOR_VARIANT[keyof typeof EDITOR_VARIANT];

export const EDITOR_VARIANT_LABEL: Record<EditorVariant, string> = {
  [EDITOR_VARIANT.SPLIT]: '모드 나누기 (#694)',
  [EDITOR_VARIANT.MERGED]: '합치기 (제안)',
};
