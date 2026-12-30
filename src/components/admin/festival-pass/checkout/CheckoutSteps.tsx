import styled from '@emotion/styled';
import { Link } from 'react-router-dom';
import CustomCheckbox from '@components/common/checkbox/CustomCheckbox';
import type { FestivalPassPaymentInfo } from '@@types/festivalPass';
import { USER_ROUTES } from '@constants/routes';
import useCopyText from '@hooks/common/useCopyText';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import type { FestivalPassOffer } from '@utils/festivalPass';
import { withDirectionParticle } from '@utils/koreanParticle';
import { formatCurrency } from '@utils/formatNumber';
import PassButton from '@components/admin/festival-pass/common/PassButton';
import CheckoutStep from './CheckoutStep';

const Container = styled.div`
  flex: 1;
  gap: 20px;
  ${colFlex()}
`;

const Summary = styled.div`
  gap: 4px;
  ${colFlex()}
`;

const Title = styled.h2`
  margin: 0;
  font-size: 24px;
  line-height: 1.45;
`;

const PriceRow = styled.div`
  gap: 8px;
  ${rowFlex({ align: 'center' })}
`;

const RegularPrice = styled.del`
  color: ${Color.MUTED_GREY};
  font-size: 16px;
`;

const Price = styled.strong`
  color: ${Color.KIO_ORANGE_DARK};
  font-size: 24px;
`;

const Discount = styled.span`
  padding: 3px 8px;
  border-radius: 4px;
  background: ${FestivalPassColor.TINT};
  color: ${FestivalPassColor.ACCENT_TEXT};
  font-size: 13px;
  font-weight: 700;
`;

const Caption = styled.p`
  margin: 0;
  color: ${FestivalPassColor.CAPTION};
  font-size: 14px;
  line-height: 1.5;
  white-space: pre-line;
`;

const SmallCaption = styled(Caption)`
  font-size: 13px;
`;

const PolicyLink = styled(Link)`
  color: ${Color.KIO_ORANGE_DARK};
  font-size: 13px;
  text-decoration: underline;
  text-underline-offset: 2px;
`;

const Agreement = styled.div`
  border-radius: 10px;
  background: ${Color.KIO_ORANGE_FAINT};

  label {
    padding: 10px 14px;
  }

  input:not(:checked) + div {
    border-color: ${FestivalPassColor.CAPTION};
    background: ${Color.WHITE};
  }
`;

const NameBox = styled.div`
  padding: 10px 14px;
  gap: 12px;
  border: 1px solid ${Color.BORDER_GREY};
  border-radius: 10px;
  color: ${FestivalPassColor.CAPTION};
  font-size: 14px;
  ${rowFlex({ align: 'center' })}
`;

const Name = styled.strong`
  flex: 1;
  color: ${FestivalPassColor.TEXT};
  font-size: 18px;
`;

interface CheckoutStepsProps {
  offer: FestivalPassOffer;
  paymentInfo: FestivalPassPaymentInfo;
  isAgreed: boolean;
  isSubmitting: boolean;
  onAgreeChange: (isAgreed: boolean) => void;
  onSubmit: () => void;
}

function CheckoutSteps({ offer, paymentInfo, isAgreed, isSubmitting, onAgreeChange, onSubmit }: CheckoutStepsProps) {
  const { copyText } = useCopyText();
  const { amount, depositorName } = paymentInfo;
  const isDiscounted = amount < offer.regularPrice;
  const nextPriceLine = isDiscounted ? `\n${offer.nextSeasonLabel}부터 ${formatCurrency(offer.regularPrice)}` : '';

  return (
    <Container>
      <Summary>
        <Title>축제 패스</Title>
        <PriceRow>
          {isDiscounted && <RegularPrice>{formatCurrency(offer.regularPrice)}</RegularPrice>}
          <Price>{formatCurrency(amount)}</Price>
          {isDiscounted && (
            <Discount>
              {offer.seasonLabel} {offer.discountPercent}% 할인
            </Discount>
          )}
        </PriceRow>
        <Caption>{`${offer.expiresOnLabel}까지 내 계정의 모든 주점에서 사용${nextPriceLine}`}</Caption>
      </Summary>

      <CheckoutStep
        order={1}
        title="환불 규정 확인하기"
        rightAction={
          <PolicyLink to={USER_ROUTES.REFUND_POLICY} target="_blank" rel="noopener noreferrer">
            환불 규정 보기
          </PolicyLink>
        }
      >
        <Agreement>
          <CustomCheckbox label="입금이 확인되면 환불되지 않는다는 점을 확인했습니다." checked={isAgreed} onChange={onAgreeChange} />
        </Agreement>
      </CheckoutStep>

      <CheckoutStep order={2} title="QR을 찍어서 송금하기">
        <NameBox>
          보내는 사람 이름
          <Name>{depositorName}</Name>
          <PassButton variant="outline" width={60} height={30} font={13} onClick={() => copyText(depositorName, '보내는 사람 이름을 복사했습니다.')}>
            복사
          </PassButton>
        </NameBox>
        <SmallCaption>{`송금할 때 보내는 사람 이름을 ${withDirectionParticle(
          depositorName,
        )} 바꿔 주시기 바랍니다.\n이 이름으로 어느 주점인지 확인합니다.`}</SmallCaption>
      </CheckoutStep>

      <CheckoutStep order={3} title="송금한 뒤 버튼 누르기">
        <PassButton width={440} height={46} font={15} disabled={!isAgreed} isLoading={isSubmitting} onClick={onSubmit}>
          입금했어요
        </PassButton>
        <SmallCaption>보통 1시간 안에 입금을 확인합니다. 새벽에 송금하면 아침에 확인합니다.</SmallCaption>
      </CheckoutStep>
    </Container>
  );
}

export default CheckoutSteps;
