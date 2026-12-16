import styled from '@emotion/styled';
import { RiArrowRightSLine } from '@remixicon/react';
import ProductVideo from '@components/user/landing/ProductVideo';
import { LandingColor } from '@resources/colors';
import phoneCamera from '@resources/image/landing/phone-camera.webp';
import qrStand from '@resources/image/landing/qr-stand.svg';
import qrOrderVideo from '@resources/video/qr-order.mp4';
import { rowFlex } from '@styles/flexStyles';
import { mobileMediaQuery } from '@styles/globalStyles';

const PHONE_RATIO = 780 / 1688;

const Scene = styled.div`
  gap: 36px;
  ${rowFlex({ justify: 'flex-end', align: 'center' })}

  ${mobileMediaQuery} {
    ${rowFlex({ justify: 'center', align: 'center' })}
  }
`;

const QrStandImage = styled.img`
  width: 240px;
  min-width: 0;
  display: block;

  ${mobileMediaQuery} {
    display: none;
  }
`;

const SceneArrow = styled(RiArrowRightSLine)`
  width: 32px;
  height: 32px;
  flex: none;
  color: ${LandingColor.OUTLINE};

  ${mobileMediaQuery} {
    display: none;
  }
`;

const Phone = styled.div`
  width: 320px;
  min-width: 0;

  ${mobileMediaQuery} {
    width: 240px;
  }
`;

function QrOrderVisual() {
  return (
    <Scene>
      <QrStandImage src={qrStand} alt="테이블에 놓인 QR 스탠드" loading="lazy" />
      <SceneArrow aria-hidden />
      <Phone>
        <ProductVideo src={qrOrderVideo} poster={phoneCamera} label="손님이 QR을 찍고 메뉴를 담아 송금까지 마치는 장면" ratio={PHONE_RATIO} shape="phone" />
      </Phone>
    </Scene>
  );
}

export default QrOrderVisual;
