import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';
import { RiBankLine } from '@remixicon/react';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { PaymentMethod } from '@@types/index';
import { PAY_METHOD_STYLE } from '@constants/data/payMethods';
import { getLogoBorder } from '@utils/payMethodStyles';
import { OrderCard } from '@components/user/order/orderCardStyles';
import OrderWaitKio from './OrderWaitKio';

const loadingDots = keyframes`
  0%, 20% { content: '.'; }
  40% { content: '..'; }
  60% { content: '...'; }
  80%, 100% { content: ''; }
`;

const Card = styled(OrderCard)`
  padding: 24px 20px 22px;
  gap: 4px;
  align-items: center;
`;

const Title = styled.h1`
  margin: 0;
  color: ${Color.TEXT_STRONG};
  font-size: 20px;
  font-weight: 700;
  line-height: 1.45;

  &::after {
    display: inline-block;
    width: 20px;
    content: '...';
    text-align: left;
    animation: ${loadingDots} 1.5s infinite;
  }
`;

const Sub = styled.p`
  margin: 0 0 12px;
  color: ${Color.TEXT_SUBTLE};
  font-size: 13px;
  line-height: 1.45;
`;

const Chip = styled.div<{ background: string }>`
  padding: 6px 14px 6px 8px;
  gap: 8px;
  border-radius: 20px;
  background: ${({ background }) => background};
  color: ${Color.TEXT_STRONG};
  font-size: 14px;
  ${rowFlex({ align: 'center' })}
`;

const ChipLogo = styled.img<{ bordered: boolean }>`
  box-sizing: border-box;
  width: 24px;
  height: 24px;
  border-radius: 7px;
  border: ${({ bordered }) => getLogoBorder(bordered)};
`;

const ChipIcon = styled.span`
  width: 24px;
  height: 24px;
  border-radius: 7px;
  background: ${Color.WHITE};
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const Amount = styled.strong`
  font-weight: 700;
`;

const Content = styled.div`
  ${colFlex({ align: 'center' })}
`;

interface OrderWaitHeaderProps {
  method: PaymentMethod;
  // 주문을 불러오기 전에 '0원'이 잠깐 보이지 않게 한다
  amount: number;
}

function OrderWaitHeader({ method, amount }: OrderWaitHeaderProps) {
  const style = PAY_METHOD_STYLE[method];

  return (
    <Card>
      <Content>
        {/* 통신이 느린 축제 날에 주문 정보를 먼저 받도록 영상은 그 뒤에 부른다 */}
        <OrderWaitKio canLoadVideo={amount > 0} />
        <Title>송금을 확인하고 있어요</Title>
        <Sub>확인되면 주문 내역으로 넘어가요</Sub>
      </Content>
      {amount > 0 && (
        <Chip background={style.background}>
          {style.logo && <ChipLogo src={style.logo} alt="" bordered={style.logoBordered} />}
          {!style.logo && (
            <ChipIcon>
              <RiBankLine size={16} color={Color.GREY} />
            </ChipIcon>
          )}
          <span>
            {style.label}로 <Amount>{amount.toLocaleString()}원</Amount>
          </span>
        </Chip>
      )}
    </Card>
  );
}

export default OrderWaitHeader;
