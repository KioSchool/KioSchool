import styled from '@emotion/styled';

const SETTLE_SECONDS = 0.4;

const Container = styled.span`
  white-space: nowrap;
`;

// 공백 한 글자만 든 칸은 접혀 사라지므로 공백을 그대로 둔다
const Cell = styled.span<{ isDigit: boolean; isSettled: boolean }>`
  display: inline-grid;
  white-space: pre;
  min-width: ${({ isDigit, isSettled }) => (isDigit && !isSettled ? '1ch' : '0')};
  transition: min-width ${SETTLE_SECONDS}s ease-out;
`;

const Sizer = styled.span`
  grid-area: 1 / 1;
  visibility: hidden;
`;

// 랜딩 글꼴은 tabular-nums를 지원하지 않아 숫자마다 폭이 다르다. 바뀌는 글자는 폭 없이 칸 가운데에 겹쳐 그려야 칸이 흔들리지 않는다
const Shown = styled.span`
  grid-area: 1 / 1;
  justify-self: center;
  width: 0;
  display: flex;
  justify-content: center;
`;

const DIGIT_PATTERN = /^\d$/;

interface SteadyDigitsProps {
  text: string;
  finalText: string;
  isSettled: boolean;
}

function SteadyDigits({ text, finalText, isSettled }: SteadyDigitsProps) {
  const finalChars = [...finalText];
  const shownChars = [...text];
  const offset = finalChars.length - shownChars.length;

  if (offset < 0) return <Container>{text}</Container>;

  return (
    <Container>
      {finalChars.map((finalChar, index) => (
        <Cell key={`${index}-${finalChar}`} isDigit={DIGIT_PATTERN.test(finalChar)} isSettled={isSettled}>
          <Sizer>{finalChar}</Sizer>
          <Shown>{shownChars[index - offset]}</Shown>
        </Cell>
      ))}
    </Container>
  );
}

export default SteadyDigits;
