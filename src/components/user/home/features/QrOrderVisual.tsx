import styled from '@emotion/styled';
import { RiArrowRightSLine } from '@remixicon/react';
import ProductVideo from '@components/user/landing/ProductVideo';
import { LandingColor } from '@resources/colors';
import phoneMenuList from '@resources/image/landing/phone-menu-list.webp';
import qrStand from '@resources/image/landing/qr-stand.svg';
import qrOrderVideo from '@resources/video/qr-order.mp4';
import { rowFlex } from '@styles/flexStyles';
import { mobileMediaQuery } from '@styles/globalStyles';

const PHONE_RATIO = 780 / 1688;

const Scene = styled.div`
  gap: 36px;
  ${rowFlex({ justify: 'flex-end', align: 'center' })}

  ${mobileMediaQuery} {
    gap: 8px;
    ${rowFlex({ justify: 'center', align: 'center' })}
  }
`;

const QrStandImage = styled.img`
  width: 240px;
  min-width: 0;
  display: block;

  ${mobileMediaQuery} {
    width: 28%;
  }
`;

const SceneArrow = styled(RiArrowRightSLine)`
  width: 32px;
  height: 32px;
  flex: none;
  color: ${LandingColor.OUTLINE};

  ${mobileMediaQuery} {
    width: 18px;
    height: 18px;
  }
`;

const Phone = styled.div`
  width: 320px;
  min-width: 0;

  ${mobileMediaQuery} {
    width: 60%;
  }
`;

function QrOrderVisual() {
  return (
    <Scene>
      <QrStandImage src={qrStand} alt="테이블에 놓인 QR 스탠드" loading="lazy" />
      <SceneArrow aria-hidden />
      <Phone>
        <ProductVideo
          src={qrOrderVideo}
          poster={phoneMenuList}
          label="손님이 메뉴를 담고 송금까지 마쳐 주문을 접수하는 장면"
          ratio={PHONE_RATIO}
          shape="phone"
        />
      </Phone>
    </Scene>
  );
}

export default QrOrderVisual;
