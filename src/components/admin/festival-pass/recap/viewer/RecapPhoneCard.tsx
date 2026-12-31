import styled from '@emotion/styled';
import { RiLinkM } from '@remixicon/react';
import { QRCodeSVG } from 'qrcode.react';
import { getSharedRecapPath } from '@constants/routes';
import useCopyText from '@hooks/common/useCopyText';
import { Color, LandingColor } from '@resources/colors';
import phoneKio from '@resources/image/festival-pass/recapPhoneKio.webp';
import { colFlex } from '@styles/flexStyles';
import ViewerButton from './ViewerButton';

const QR_SIZE = 168;

const Container = styled.section`
  width: 316px;
  margin-left: 20px;
  padding: 28px;
  gap: 18px;
  box-sizing: border-box;
  border-radius: 24px;
  background: ${Color.WHITE};
  color: ${LandingColor.TEXT};
  text-align: center;
  ${colFlex({ justify: 'center', align: 'center' })}
`;

const Kio = styled.img`
  width: 173px;
  height: max(40px, calc(var(--recap-media-height) - 279px));
  object-fit: contain;
`;

const Title = styled.h3`
  margin: 0;
  font-size: 21px;
  line-height: 1.4;
`;

const Guide = styled.p`
  margin: 0;
  color: ${LandingColor.SUB_TEXT};
  font-size: 15px;
  line-height: 1.5;
`;

interface RecapPhoneCardProps {
  shareToken: string;
  hasEveryItem: boolean;
}

function RecapPhoneCard({ shareToken, hasEveryItem }: RecapPhoneCardProps) {
  const { copyText } = useCopyText();
  const shareUrl = `${window.location.origin}${getSharedRecapPath(shareToken)}`;

  return (
    <Container>
      <Kio src={phoneKio} alt="" />
      <Title>휴대폰으로 한 번에 받기</Title>
      <QRCodeSVG value={shareUrl} size={QR_SIZE} />
      <Guide>
        카메라로 찍으면 {hasEveryItem ? '동영상, 포스터,' : '휴대폰에서'}
        <br />
        {hasEveryItem ? '카드를 모두 받을 수 있어요' : '바로 받을 수 있어요'}
      </Guide>
      <ViewerButton
        width={260}
        height={48}
        variant="light"
        icon={<RiLinkM size={18} />}
        onClick={() => copyText(shareUrl, '링크를 복사했어요. 단톡방에 붙여 넣어 보세요.')}
      >
        단톡방에 보낼 링크 복사
      </ViewerButton>
    </Container>
  );
}

export default RecapPhoneCard;
