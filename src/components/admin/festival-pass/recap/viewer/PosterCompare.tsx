import { useState } from 'react';
import styled from '@emotion/styled';
import { RiCheckboxCircleFill } from '@remixicon/react';
import type { RecapPosterChoice } from '@@types/festivalPass';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import ViewerButton from './ViewerButton';

const Container = styled.section`
  flex-shrink: 0;
  gap: 20px;
  ${colFlex()}
`;

const Title = styled.h2`
  margin: 0;
  font-size: 22px;
  line-height: 1.5;
`;

const Row = styled.div`
  gap: 20px;
  ${rowFlex()}
`;

const Buttons = styled.div`
  gap: 10px;
  ${rowFlex()}
`;

const Drawing = styled.figure<{ isNew?: boolean }>`
  margin: 0;
  gap: 10px;
  color: ${({ isNew }) => (isNew ? Color.KIO_ORANGE : FestivalPassColor.DARK_TEXT)};
  font-size: 16px;
  font-weight: ${({ isNew }) => (isNew ? 700 : 400)};
  ${colFlex({ align: 'center' })}
`;

const Image = styled.img<{ isNew?: boolean }>`
  width: 236px;
  height: 420px;
  box-sizing: border-box;
  border: ${({ isNew }) => (isNew ? `4px solid ${Color.KIO_ORANGE}` : 'none')};
  border-radius: 14px;
  object-fit: cover;
`;

const Caption = styled.figcaption`
  gap: 6px;
  ${rowFlex({ align: 'center' })}
`;

interface PosterCompareProps {
  originalUrl: string;
  redrawnUrl: string;
  onChoose: (choice: RecapPosterChoice) => Promise<void>;
}

function PosterCompare({ originalUrl, redrawnUrl, onChoose }: PosterCompareProps) {
  const [savingChoice, setSavingChoice] = useState<RecapPosterChoice | null>(null);

  const handleChoose = (choice: RecapPosterChoice) => {
    setSavingChoice(choice);
    onChoose(choice).finally(() => setSavingChoice(null));
  };

  return (
    <Container>
      <Title>어느 그림이 더 마음에 드세요?</Title>
      <Row>
        <Drawing>
          <Image src={originalUrl} alt="전 그림" />
          <Caption>전 그림</Caption>
        </Drawing>
        <Drawing isNew>
          <Image src={redrawnUrl} alt="새 그림" isNew />
          <Caption>
            <RiCheckboxCircleFill size={20} />새 그림
          </Caption>
        </Drawing>
      </Row>
      <Buttons>
        <ViewerButton
          width={242}
          height={49}
          variant="outline"
          isLoading={savingChoice === 'ORIGINAL'}
          disabled={savingChoice !== null}
          onClick={() => handleChoose('ORIGINAL')}
        >
          전 그림 그대로 두기
        </ViewerButton>
        <ViewerButton width={240} height={49} isLoading={savingChoice === 'REDRAWN'} disabled={savingChoice !== null} onClick={() => handleChoose('REDRAWN')}>
          새 그림으로 바꾸기
        </ViewerButton>
      </Buttons>
    </Container>
  );
}

export default PosterCompare;
