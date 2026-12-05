import styled from '@emotion/styled';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

export const BillLine = styled.div`
  font-size: 14px;
  color: ${Color.TEXT_DEFAULT};
  gap: 8px;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

export const BillLineName = styled.div`
  min-width: 0;
  gap: 6px;
  ${rowFlex({ align: 'center' })}
`;

export const BillQuantity = styled.span`
  font-size: 13px;
  color: ${Color.MUTED_GREY};
`;

export const BillAmount = styled.span`
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`;

export const BillPillButton = styled.button<{ primary?: boolean }>`
  height: 30px;
  flex-shrink: 0;
  padding: 0 12px;
  border: 1px solid ${({ primary }) => (primary ? Color.KIO_ORANGE : Color.BORDER_GREY)};
  border-radius: 999px;
  background-color: ${({ primary }) => (primary ? Color.KIO_ORANGE : Color.WHITE)};
  font-family: inherit;
  font-size: 12px;
  font-weight: 700;
  color: ${({ primary }) => (primary ? Color.WHITE : Color.TEXT_DEFAULT)};
  cursor: pointer;

  &:disabled {
    border-color: ${Color.BORDER_GREY};
    background-color: ${Color.BORDER_GREY};
    color: ${Color.TEXT_HINT};
    cursor: default;
  }
`;
