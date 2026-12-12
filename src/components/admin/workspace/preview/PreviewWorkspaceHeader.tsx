import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { OrderDescription, OrderHeader, OrderTitle } from '@components/user/order/orderMenuStyles';
import PreviewEmptySlot from './PreviewEmptySlot';
import { PREVIEW_EMPTY_TEXT } from './workspacePreviewData';
import { previewHighlightStyle } from './workspacePreviewStyles';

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
    <OrderHeader>
      <FieldArea isPadded={isNameEmptySlot} highlighted={isNameFocused && !isNameEmptySlot}>
        {isNameEmptySlot && <PreviewEmptySlot text={PREVIEW_EMPTY_TEXT.NAME} />}
        {!isNameEmptySlot && <OrderTitle>{name}</OrderTitle>}
      </FieldArea>
      <FieldArea isPadded={isDescriptionEmptySlot} highlighted={isDescriptionFocused && !isDescriptionEmptySlot}>
        {isDescriptionEmptySlot && <PreviewEmptySlot text={PREVIEW_EMPTY_TEXT.DESCRIPTION} />}
        {!isDescriptionEmptySlot && <OrderDescription>{description}</OrderDescription>}
      </FieldArea>
    </OrderHeader>
  );
}

export default PreviewWorkspaceHeader;
