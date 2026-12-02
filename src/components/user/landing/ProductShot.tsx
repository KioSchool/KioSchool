import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { LandingCrop, landingFrameStyle, landingMobileCropFrameStyle, landingMobileCropMediaStyle } from '@styles/landingStyles';
import { mobileMediaQuery } from '@styles/globalStyles';

type ProductShotShape = 'screen' | 'phone';

const PHONE_SHAPE_STYLE = css`
  border-radius: 28px;

  ${mobileMediaQuery} {
    border-radius: 16px;
  }
`;

const FRAME_ONLY_PROPS = ['ratio', 'shape', 'maxWidth', 'mobileCrop'];

const Frame = styled('div', { shouldForwardProp: (prop) => !FRAME_ONLY_PROPS.includes(prop) })<{
  ratio: number;
  shape: ProductShotShape;
  maxWidth?: number;
  mobileCrop?: LandingCrop;
}>`
  ${landingFrameStyle}
  width: 100%;
  aspect-ratio: ${({ ratio }) => ratio};
  ${({ maxWidth }) => maxWidth && `max-width: ${maxWidth}px;`}
  ${({ shape }) => shape === 'phone' && PHONE_SHAPE_STYLE}
  ${({ ratio, mobileCrop }) => mobileCrop && landingMobileCropFrameStyle(ratio, mobileCrop)}
`;

const Image = styled('img', { shouldForwardProp: (prop) => prop !== 'mobileCrop' })<{ mobileCrop?: LandingCrop }>`
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: top left;
  ${({ mobileCrop }) => mobileCrop && landingMobileCropMediaStyle(mobileCrop)}
`;

interface ProductShotProps {
  src: string;
  alt: string;
  ratio: number;
  shape?: ProductShotShape;
  maxWidth?: number;
  mobileCrop?: LandingCrop;
}

function ProductShot({ src, alt, ratio, shape = 'screen', maxWidth, mobileCrop }: ProductShotProps) {
  return (
    <Frame ratio={ratio} shape={shape} maxWidth={maxWidth} mobileCrop={mobileCrop}>
      <Image src={src} alt={alt} loading="lazy" mobileCrop={mobileCrop} />
    </Frame>
  );
}

export default ProductShot;
