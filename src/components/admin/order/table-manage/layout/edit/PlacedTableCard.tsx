import styled from '@emotion/styled';
import { css } from '@emotion/react';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

const Container = styled.div<{ isLifted: boolean }>`
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  border: 1px solid ${Color.HEAVY_GREY};
  border-radius: 8px;
  background-color: #f4f4f4;
  color: ${Color.GREY};
  font-size: 16px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  ${({ isLifted }) =>
    isLifted &&
    css`
      border: 2px solid ${Color.KIO_ORANGE};
      background-color: ${Color.WHITE};
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    `}
  ${rowFlex({ justify: 'center', align: 'center' })};
`;

interface PlacedTableCardProps {
  tableNumber: number;
  isLifted?: boolean;
}

function PlacedTableCard({ tableNumber, isLifted = false }: PlacedTableCardProps) {
  return <Container isLifted={isLifted}>{tableNumber}</Container>;
}

export default PlacedTableCard;
