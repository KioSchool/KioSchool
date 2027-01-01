import { useState } from 'react';
import styled from '@emotion/styled';
import PassButton from '@components/admin/festival-pass/common/PassButton';
import PassModal from '@components/common/modal/PassModal';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { formatPosterCount } from '@utils/recap';

const DIALOG_WIDTH = 520;
const BUTTON = { width: 222, height: 49, font: 15 };

const Content = styled.div`
  padding: 32px;
  gap: 20px;
  ${colFlex()}
`;

const Title = styled.h2`
  margin: 0;
  color: ${FestivalPassColor.DARK};
  font-size: 22px;
  line-height: 1.5;
`;

const StyleGuide = styled.div`
  padding: 16px;
  gap: 18px;
  border-radius: 12px;
  background: ${Color.KIO_ORANGE_FAINT};
  color: ${Color.TEXT_DEFAULT};
  font-size: 15px;
  line-height: 1.55;
  ${rowFlex({ align: 'center' })}
`;

const Thumbnail = styled.img`
  width: 63px;
  height: 112px;
  border-radius: 8px;
  object-fit: cover;
`;

const StyleTitle = styled.strong`
  margin-bottom: 4px;
  display: block;
  color: ${FestivalPassColor.TEXT};
  font-size: 17px;
`;

const Text = styled.div``;

const Buttons = styled.div`
  gap: 10px;
  ${rowFlex()}
`;

const Limit = styled.p`
  margin: 0;
  color: ${FestivalPassColor.CAPTION};
  font-size: 14px;
  line-height: 1.5;
`;

const getLimitText = (posterCount: number, redrawsLeft: number): string => {
  if (redrawsLeft === 1) return '한 번 더 다시 그릴 수 있습니다.';
  const scope = posterCount > 1 ? `${formatPosterCount(posterCount)}을 합쳐 ` : '';
  return `${scope}${redrawsLeft}번까지 다시 그릴 수 있습니다.`;
};

interface PosterRedrawDialogProps {
  posterUrl: string;
  posterCount: number;
  redrawsLeft: number;
  onConfirm: () => Promise<void>;
  onClose: () => void;
}

function PosterRedrawDialog({ posterUrl, posterCount, redrawsLeft, onConfirm, onClose }: PosterRedrawDialogProps) {
  const [isRequesting, setIsRequesting] = useState(false);

  const handleConfirm = () => {
    setIsRequesting(true);
    onConfirm().finally(onClose);
  };

  return (
    <PassModal title="포스터 다시 그리기" width={DIALOG_WIDTH} showCloseButton={false} onClose={onClose}>
      <Content>
        <Title>이 포스터를 다시 그릴까요?</Title>
        <StyleGuide>
          <Thumbnail src={posterUrl} alt="" />
          <Text>
            <StyleTitle>그림체는 바뀌지 않습니다</StyleTitle>
            그림체 여섯 가지는 모든 주점이 같습니다.
            <br />
            같은 그림체로 그림만 새로 그립니다.
          </Text>
        </StyleGuide>
        <Buttons>
          <PassButton {...BUTTON} variant="plain" disabled={isRequesting} onClick={onClose}>
            취소
          </PassButton>
          <PassButton {...BUTTON} isLoading={isRequesting} onClick={handleConfirm}>
            다시 그리기
          </PassButton>
        </Buttons>
        <Limit>약 1분 걸립니다. {getLimitText(posterCount, redrawsLeft)}</Limit>
      </Content>
    </PassModal>
  );
}

export default PosterRedrawDialog;
