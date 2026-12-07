import { css } from '@emotion/react';
import styled from '@emotion/styled';
import SelectedSnapDisplay from '@components/common/slider/SliderSelectedSnapDisplay';
import { DEFAULT_FOCAL_POINT, ORDER_IMAGE_HEIGHT_PX } from '@constants/data/workspaceImageData';
import { Color } from '@resources/colors';
import defaultWorkspaceImage from '@resources/image/defaultWorkspaceImage.png';
import { FocalPoint } from '@@types/index';
import { toObjectPosition } from '@utils/imageFocalPoint';

const HIGHLIGHT_WIDTH_PX = 3;

const Container = styled.div<{ highlighted: boolean }>`
  position: relative;
  width: 100%;
  height: ${ORDER_IMAGE_HEIGHT_PX}px;
  ${({ highlighted }) =>
    highlighted &&
    css`
      &::after {
        content: '';
        position: absolute;
        inset: 0;
        border: ${HIGHLIGHT_WIDTH_PX}px solid ${Color.KIO_ORANGE};
        pointer-events: none;
      }
    `}
`;

const Image = styled.img<{ objectPosition: string }>`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: ${({ objectPosition }) => objectPosition};
`;

export interface PreviewImage {
  url: string;
  focalPoint: FocalPoint;
}

interface PreviewWorkspaceImageProps {
  images: PreviewImage[];
  activeIndex: number;
  highlighted: boolean;
}

function PreviewWorkspaceImage({ images, activeIndex, highlighted }: PreviewWorkspaceImageProps) {
  const activeImage = images[Math.min(activeIndex, images.length - 1)];
  const imageUrl = activeImage?.url || defaultWorkspaceImage;
  const focalPoint = activeImage?.focalPoint ?? DEFAULT_FOCAL_POINT;
  const snapCount = Math.max(images.length, 1);
  const selectedSnap = Math.min(activeIndex, snapCount - 1);

  return (
    <Container highlighted={highlighted}>
      <Image src={imageUrl} alt="" objectPosition={toObjectPosition(focalPoint)} />
      <SelectedSnapDisplay selectedSnap={selectedSnap} snapCount={snapCount} />
    </Container>
  );
}

export default PreviewWorkspaceImage;
