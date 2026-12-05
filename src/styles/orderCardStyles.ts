import styled from '@emotion/styled';
import { RiCheckboxCircleFill } from '@remixicon/react';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { Color } from '@resources/colors';
import { expandButtonStyle } from '@styles/buttonStyles';

// height는 안쪽 높이다. 체험(/demo)처럼 바깥에서 box-sizing: border-box를 거는 페이지에서도 운영진 화면과 같은 크기로 그리게 명시한다
export const CardContainer = styled.div<{ height: number }>`
  box-sizing: content-box;
  background-color: ${Color.WHITE};
  min-width: 150px;
  height: ${(props) => props.height}px;
  border-radius: 16px;
  border: 1px solid ${Color.BORDER_GREY};
  padding: 12px 15px;
  ${colFlex({
    justify: 'flex-start',
    align: 'start',
  })}

  &:hover {
    background-color: ${Color.KIO_ORANGE};

    & * {
      background-color: ${Color.KIO_ORANGE};
      color: ${Color.WHITE};
      stroke: ${Color.WHITE};
    }
  }
`;

export const OrderInfoContainer = styled.div`
  box-sizing: border-box;
  width: 100%;
  cursor: pointer;
  border-radius: 10px;
  flex-grow: 1;
  min-height: 0;
  ${colFlex()}
`;

export const TitleContainer = styled.div`
  width: 100%;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

export const TableNumberBadge = styled.span`
  flex-shrink: 0;
  padding: 2px 7px;
  border: 1px solid ${Color.KIO_ORANGE_ICON_BG};
  border-radius: 999px;
  font-size: 12px;
  font-weight: 800;
  line-height: 18px;
  white-space: nowrap;
  color: ${Color.KIO_ORANGE_DARK};
  background-color: ${Color.KIO_ORANGE_FAINT};
`;

export const DescriptionContainer = styled.div`
  width: 100%;
  height: 24px;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

export const CardFooter = styled.div`
  flex-shrink: 0;
  width: 100%;
  height: 24px;
  box-sizing: border-box;
  ${rowFlex({ justify: 'space-between', align: 'end' })}
`;

// 카드에 마우스를 올리면 CardContainer가 안쪽 요소를 전부 주황으로 칠하므로 버튼만 흰 바탕으로 뒤집는다
export const OrderAcceptButton = styled.button`
  height: 24px;
  padding: 0 10px;
  border: none;
  border-radius: 999px;
  font-family: inherit;
  font-size: 11px;
  font-weight: 800;
  white-space: nowrap;
  color: ${Color.WHITE};
  background-color: ${Color.KIO_ORANGE};
  cursor: pointer;

  div:hover > div > && {
    color: ${Color.KIO_ORANGE};
    background-color: ${Color.WHITE};
  }
`;

export const CheckIcon = styled(RiCheckboxCircleFill)`
  width: 20px;
  height: 20px;
  color: ${Color.GREY};
  ${expandButtonStyle}
`;

interface CardTextProps {
  size: number;
  weight?: string | number;
  height?: number;
}

export const CardText = styled.span<CardTextProps>`
  height: ${(props) => props.height || 'auto'};
  font-size: ${(props) => props.size}px;
  font-weight: ${(props) => props.weight || 400};
  color: ${Color.TEXT_DEFAULT};
  cursor: pointer;
  background-color: transparent;
`;

export const HorizontalLine = styled.hr`
  width: 100%;
  border: 0.8px solid ${Color.BORDER_GREY};
`;

export const HeaderContainer = styled.div``;
