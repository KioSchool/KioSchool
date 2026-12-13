import styled from '@emotion/styled';
import WorkspaceNotice from '@components/user/order/WorkspaceNotice';
import { DEMO_CATEGORIES, DEMO_PRODUCTS } from '@constants/data/demo/demoSeed';
import { CUSTOMER_SCREEN_WIDTH_PX } from '@constants/layout';
import { Color } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import PreviewCategoryBadges from './PreviewCategoryBadges';
import PreviewEmptySlot from './PreviewEmptySlot';
import PreviewProductList from './PreviewProductList';
import PreviewWorkspaceHeader from './PreviewWorkspaceHeader';
import PreviewWorkspaceImage, { PreviewImage } from './PreviewWorkspaceImage';
import {
  PREVIEW_DEVICE_BORDER_PX,
  PREVIEW_DEVICE_HEIGHT_PX,
  PREVIEW_DEVICE_WIDTH_PX,
  PREVIEW_EMPTY_TEXT,
  PREVIEW_SCREEN_ZOOM,
  WORKSPACE_INFO_FIELD,
  WorkspaceInfoField,
} from './workspacePreviewData';

const DESCRIPTION_LINE_HEIGHT = 1.5;
const DESCRIPTION_LINE_COUNT = 2;

const Container = styled.aside`
  width: ${PREVIEW_DEVICE_WIDTH_PX}px;
  gap: 14px;
  ${colFlex()}
`;

const Heading = styled.div`
  gap: 3px;
  ${colFlex()}
`;

const Title = styled.h3`
  margin: 0;
  font-size: 16px;
  color: ${Color.TEXT_STRONG};
`;

const Description = styled.p`
  min-height: ${DESCRIPTION_LINE_HEIGHT * DESCRIPTION_LINE_COUNT}em;
  margin: 0;
  font-size: 12px;
  line-height: ${DESCRIPTION_LINE_HEIGHT};
  color: ${Color.TEXT_SUBTLE};
  word-break: keep-all;
`;

const UnsavedLabel = styled.span`
  display: block;
  color: ${Color.KIO_ORANGE};
`;

const Device = styled.div`
  overflow: hidden;
  width: 100%;
  height: ${PREVIEW_DEVICE_HEIGHT_PX}px;
  border: ${PREVIEW_DEVICE_BORDER_PX}px solid ${Color.BORDER_GREY};
  border-radius: 24px;
  box-sizing: border-box;
  background: ${Color.WHITE};
  box-shadow: 0 12px 32px rgba(37, 40, 43, 0.1);
`;

const ScrollArea = styled.div`
  width: 100%;
  height: 100%;
  overflow-y: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

const CustomerScreen = styled.div`
  width: ${CUSTOMER_SCREEN_WIDTH_PX}px;
  zoom: ${PREVIEW_SCREEN_ZOOM};
  background: ${Color.WHITE};
  ${colFlex({ align: 'center' })}
`;

const SampleMenuCaption = styled.p`
  margin: 0;
  font-size: 12px;
  color: ${Color.TEXT_HINT};
  text-align: center;
`;

const NoticeSlotArea = styled.div`
  width: 100%;
  padding: 0 20px;
  margin: 15px 0 30px 0;
  box-sizing: border-box;
`;

interface WorkspaceInfoPreviewProps {
  name: string;
  description: string;
  notice: string;
  images: PreviewImage[];
  activeImageIndex: number;
  focusedField: WorkspaceInfoField | null;
  isDirty: boolean;
}

function WorkspaceInfoPreview({ name, description, notice, images, activeImageIndex, focusedField, isDirty }: WorkspaceInfoPreviewProps) {
  const isNoticeFocused = focusedField === WORKSPACE_INFO_FIELD.NOTICE;

  return (
    <Container>
      <Heading>
        <Title>손님 주문 화면 미리보기</Title>
        <Description>
          {!isDirty && '지금 손님에게 보이는 화면이에요.'}
          {isDirty && <UnsavedLabel>저장 전이에요.</UnsavedLabel>}
          {isDirty && "'편집 완료'를 누르면 손님 화면에 바로 반영돼요."}
        </Description>
      </Heading>
      <Device>
        <ScrollArea>
          <CustomerScreen>
            <PreviewWorkspaceImage images={images} activeIndex={activeImageIndex} highlighted={focusedField === WORKSPACE_INFO_FIELD.IMAGE} />
            <PreviewWorkspaceHeader
              name={name}
              description={description}
              isNameFocused={focusedField === WORKSPACE_INFO_FIELD.NAME}
              isDescriptionFocused={focusedField === WORKSPACE_INFO_FIELD.DESCRIPTION}
            />
            <PreviewCategoryBadges categories={DEMO_CATEGORIES} products={DEMO_PRODUCTS} />
            {notice && <WorkspaceNotice notice={notice} highlighted={isNoticeFocused} />}
            {!notice && isNoticeFocused && (
              <NoticeSlotArea>
                <PreviewEmptySlot text={PREVIEW_EMPTY_TEXT.NOTICE} />
              </NoticeSlotArea>
            )}
            <PreviewProductList categories={DEMO_CATEGORIES} products={DEMO_PRODUCTS} />
          </CustomerScreen>
        </ScrollArea>
      </Device>
      <SampleMenuCaption>메뉴는 예시예요.</SampleMenuCaption>
    </Container>
  );
}

export default WorkspaceInfoPreview;
