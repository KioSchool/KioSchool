import { ButtonHTMLAttributes } from 'react';
import styled from '@emotion/styled';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

const LABEL_Z_INDEX = 10;

const Button = styled.button`
  position: relative;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 1px solid ${Color.BORDER_GREY};
  border-radius: 8px;
  box-sizing: border-box;
  background: ${Color.WHITE};
  color: ${Color.TEXT_DEFAULT};
  cursor: pointer;
  ${rowFlex({ justify: 'center', align: 'center' })}

  &:hover {
    background: ${Color.GREY_FAINT};
  }

  &:hover > span,
  &:focus-visible > span {
    visibility: visible;
    opacity: 1;
  }
`;

const Label = styled.span`
  position: absolute;
  bottom: calc(100% + 6px);
  left: 50%;
  z-index: ${LABEL_Z_INDEX};
  padding: 5px 8px;
  border-radius: 6px;
  background: ${Color.TEXT_STRONG};
  font-size: 11px;
  font-weight: 700;
  color: ${Color.WHITE};
  white-space: nowrap;
  transform: translateX(-50%);
  visibility: hidden;
  opacity: 0;
  transition: opacity 0.15s ease;
  pointer-events: none;
`;

interface ProductCardActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
}

function ProductCardActionButton({ label, children, ...props }: ProductCardActionButtonProps) {
  return (
    <Button type="button" aria-label={label} {...props}>
      {children}
      <Label aria-hidden="true">{label}</Label>
    </Button>
  );
}

export default ProductCardActionButton;
