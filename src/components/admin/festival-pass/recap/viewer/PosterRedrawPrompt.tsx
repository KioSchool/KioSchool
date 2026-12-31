import styled from '@emotion/styled';
import InquiryLink from '@components/admin/festival-pass/common/InquiryLink';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

const Container = styled.p`
  margin: 0;
  gap: 10px;
  color: #c5ccd3;
  font-size: 15px;
  line-height: 1.55;
  ${rowFlex({ align: 'center' })}
`;

const RedrawButton = styled.button`
  padding: 0;
  border: none;
  background: none;
  color: ${Color.WHITE};
  font: inherit;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;
`;

const Inquiry = styled.strong`
  color: ${Color.WHITE};
`;

interface PosterRedrawPromptProps {
  redrawsLeft: number;
  onRedraw: () => void;
}

function PosterRedrawPrompt({ redrawsLeft, onRedraw }: PosterRedrawPromptProps) {
  if (redrawsLeft <= 0) {
    return (
      <Container>
        다시 그리기를 모두 사용했습니다.
        <Inquiry>
          <InquiryLink draft={{ title: '축제 RECAP 포스터 다시 그리기' }}>문의하기</InquiryLink>
        </Inquiry>
      </Container>
    );
  }

  return (
    <Container>
      그림이 마음에 들지 않으시나요?
      <RedrawButton type="button" onClick={onRedraw}>
        다시 그리기
      </RedrawButton>
    </Container>
  );
}

export default PosterRedrawPrompt;
