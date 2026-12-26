import styled from '@emotion/styled';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import { EDITOR_VARIANT, EDITOR_VARIANT_LABEL, EditorVariant } from './editorVariant';

const VARIANTS = [EDITOR_VARIANT.SPLIT, EDITOR_VARIANT.MERGED];

const Container = styled.div`
  position: fixed;
  left: 50%;
  bottom: 20px;
  z-index: 1001;
  transform: translateX(-50%);
  padding: 8px 8px 8px 16px;
  border-radius: 12px;
  background-color: ${Color.BLACK};
  gap: 4px;
  ${rowFlex({ align: 'center' })};
`;

const Label = styled.div`
  margin-right: 8px;
  font-size: 13px;
  white-space: nowrap;
  color: ${Color.WHITE};
`;

const VariantButton = styled.button<{ active: boolean }>`
  height: 32px;
  padding: 0 12px;
  border: none;
  border-radius: 8px;
  background-color: ${({ active }) => (active ? Color.WHITE : 'transparent')};
  color: ${({ active }) => (active ? Color.BLACK : Color.WHITE)};
  font-family: inherit;
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
`;

interface EditorVariantSwitchProps {
  variant: EditorVariant;
  onChange: (variant: EditorVariant) => void;
}

function EditorVariantSwitch({ variant, onChange }: EditorVariantSwitchProps) {
  return (
    <Container>
      <Label>배치 편집 비교</Label>
      {VARIANTS.map((item) => (
        <VariantButton key={item} type="button" active={item === variant} aria-pressed={item === variant} onClick={() => onChange(item)}>
          {EDITOR_VARIANT_LABEL[item]}
        </VariantButton>
      ))}
    </Container>
  );
}

export default EditorVariantSwitch;
