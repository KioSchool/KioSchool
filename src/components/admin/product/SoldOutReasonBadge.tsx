import styled from '@emotion/styled';
import { RiErrorWarningFill } from '@remixicon/react';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

const TOOLTIP_Z_INDEX = 10;

const Container = styled.div`
  position: relative;
  ${rowFlex({ align: 'center' })}

  &:hover > [role='tooltip'],
  &:focus-within > [role='tooltip'] {
    visibility: visible;
    opacity: 1;
  }
`;

const Badge = styled.span`
  padding: 4px 8px;
  border-radius: 999px;
  background: ${Color.LIGHT_RED};
  font-size: 11px;
  font-weight: 700;
  color: ${Color.RED};
  cursor: default;
  gap: 4px;
  ${rowFlex({ align: 'center' })}
`;

const Tooltip = styled.div`
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: ${TOOLTIP_Z_INDEX};
  min-width: 180px;
  padding: 10px 12px;
  border-radius: 8px;
  background: ${Color.TEXT_STRONG};
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.16);
  color: ${Color.WHITE};
  visibility: hidden;
  opacity: 0;
  transition: opacity 0.15s ease;
  pointer-events: none;
  gap: 6px;
  ${colFlex()}
`;

const TooltipTitle = styled.span`
  font-size: 12px;
  font-weight: 700;
`;

const ReasonList = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  gap: 4px;
  ${colFlex()}
`;

const ReasonItem = styled.li`
  font-size: 12px;
  color: ${Color.HEAVY_GREY};
  white-space: nowrap;
`;

interface SoldOutReasonBadgeProps {
  soldOutProductNames: string[];
}

function getBadgeLabel(productNames: string[]): string {
  if (productNames.length === 0) return '판매 중지';
  if (productNames.length === 1) return `${productNames[0]} 품절로 자동 품절`;
  return `${productNames[0]} 외 ${productNames.length - 1}개 품절로 자동 품절`;
}

function SoldOutReasonBadge({ soldOutProductNames }: SoldOutReasonBadgeProps) {
  return (
    <Container tabIndex={0}>
      <Badge>
        <RiErrorWarningFill size={12} />
        {getBadgeLabel(soldOutProductNames)}
      </Badge>
      {soldOutProductNames.length > 0 && (
        <Tooltip role="tooltip">
          <TooltipTitle>품절된 연결 메뉴</TooltipTitle>
          <ReasonList>
            {soldOutProductNames.map((name) => (
              <ReasonItem key={name}>{name}</ReasonItem>
            ))}
          </ReasonList>
        </Tooltip>
      )}
    </Container>
  );
}

export default SoldOutReasonBadge;
