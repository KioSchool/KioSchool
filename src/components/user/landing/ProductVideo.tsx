import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { LandingCrop, landingFrameStyle, landingMobileCropFrameStyle, landingMobileCropMediaStyle } from '@styles/landingStyles';
import { mobileMediaQuery } from '@styles/globalStyles';

type ProductVideoShape = 'screen' | 'phone';

const PHONE_SHAPE_STYLE = css`
  border-radius: 28px;

  ${mobileMediaQuery} {
    border-radius: 16px;
  }
`;

const FRAME_ONLY_PROPS = ['ratio', 'shape', 'maxWidth', 'mobileCrop'];

const Frame = styled('div', { shouldForwardProp: (prop) => !FRAME_ONLY_PROPS.includes(prop) })<{
  ratio: number;
  shape: ProductVideoShape;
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

const Video = styled('video', { shouldForwardProp: (prop) => prop !== 'mobileCrop' })<{ mobileCrop?: LandingCrop }>`
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: top left;
  ${({ mobileCrop }) => mobileCrop && landingMobileCropMediaStyle(mobileCrop)}
`;

interface ProductVideoProps {
  src: string;
  poster: string;
  label: string;
  ratio: number;
  shape?: ProductVideoShape;
  maxWidth?: number;
  mobileCrop?: LandingCrop;
}

function ProductVideo({ src, poster, label, ratio, shape = 'screen', maxWidth, mobileCrop }: ProductVideoProps) {
  return (
    <Frame ratio={ratio} shape={shape} maxWidth={maxWidth} mobileCrop={mobileCrop}>
      <Video mobileCrop={mobileCrop} src={src} poster={poster} aria-label={label} autoPlay muted loop playsInline preload="metadata" />
    </Frame>
  );
}

export default ProductVideo;
