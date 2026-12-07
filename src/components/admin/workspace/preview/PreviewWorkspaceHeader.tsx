import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { Color } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import PreviewEmptySlot from './PreviewEmptySlot';
import { PREVIEW_EMPTY_TEXT } from './workspacePreviewData';
import { previewHighlightStyle } from './workspacePreviewStyles';

const Header = styled.div`
  width: 100%;
  min-height: 120px;
  word-break: keep-all;
  gap: 7px;
  ${colFlex({ justify: 'center', align: 'center' })}
`;

const FieldArea = styled.div<{ isPadded: boolean; highlighted: boolean }>`
  width: 100%;
  box-sizing: border-box;
  ${({ isPadded }) =>
    isPadded &&
    css`
      padding: 0 24px;
    `}
  ${({ highlighted }) => previewHighlightStyle(highlighted)}
`;

const Title = styled.div`
  color: ${Color.TEXT_STRONG};
  font-size: 24px;
  font-weight: 700;
  text-align: center;
`;

const Description = styled.div`
  font-size: 15px;
  line-height: 1.45;
  color: ${Color.TEXT_SUBTLE};
  text-align: center;
  white-space: pre-wrap;
`;

interface PreviewWorkspaceHeaderProps {
  name: string;
  description: string;
  isNameFocused: boolean;
  isDescriptionFocused: boolean;
}

function PreviewWorkspaceHeader({ name, description, isNameFocused, isDescriptionFocused }: PreviewWorkspaceHeaderProps) {
  const isNameEmptySlot = isNameFocused && !name;
  const isDescriptionEmptySlot = isDescriptionFocused && !description;

  return (
    <Header>
      <FieldArea isPadded={isNameEmptySlot} highlighted={isNameFocused && !isNameEmptySlot}>
        {isNameEmptySlot && <PreviewEmptySlot text={PREVIEW_EMPTY_TEXT.NAME} />}
        {!isNameEmptySlot && <Title>{name}</Title>}
      </FieldArea>
      <FieldArea isPadded highlighted={isDescriptionFocused && !isDescriptionEmptySlot}>
        {isDescriptionEmptySlot && <PreviewEmptySlot text={PREVIEW_EMPTY_TEXT.DESCRIPTION} />}
        {!isDescriptionEmptySlot && <Description>{description}</Description>}
      </FieldArea>
    </Header>
  );
}

export default PreviewWorkspaceHeader;
