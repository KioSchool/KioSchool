import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

export const OrderHeader = styled.div`
  width: 100%;
  min-height: 120px;
  word-break: keep-all;
  gap: 7px;
  ${colFlex({ justify: 'center', align: 'center' })}
`;

export const OrderTitle = styled.div`
  color: ${Color.TEXT_STRONG};
  font-size: 24px;
  font-weight: 700;
  text-align: center;
`;

export const OrderDescription = styled.div`
  padding: 0 24px;
  font-size: 15px;
  line-height: 1.45;
  color: ${Color.TEXT_SUBTLE};
  text-align: center;
  white-space: pre-wrap;
`;

export const categoryBadgeListStyle = css`
  width: 100%;
  height: auto;
  padding: 0 10px;
  box-sizing: border-box;
  gap: 8px;
  overflow-x: auto;
  white-space: nowrap;
  border-top: 6px solid ${Color.LIGHT_GREY};
  border-bottom: 1px solid ${Color.LIGHT_GREY};
  ${rowFlex({ align: 'center' })}

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const categoryBadgeStyle = css`
  width: auto;
  padding: 10px 10px;
  border-bottom: 3px solid transparent;
`;

export const categoryBadgeActiveStyle = css`
  border-bottom: 3px solid ${Color.KIO_ORANGE};
  color: ${Color.KIO_ORANGE};
  font-weight: 600;
`;

export const MenuList = styled.div`
  box-sizing: border-box;
  width: 100%;
  padding: 0 20px;
`;

export const menuSectionStyle = css`
  padding: 17px 0 10px 0;
  border-bottom: 7px solid ${Color.LIGHT_GREY};
`;

export const menuLastSectionStyle = css`
  border-bottom-color: transparent;
`;

export const MenuCategoryTitle = styled.div`
  font-size: 20px;
  font-weight: 700;
  color: ${Color.TEXT_STRONG};
  padding: 10px 0;
`;

export const MenuProductItem = styled.div`
  width: 100%;
`;
