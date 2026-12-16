import styled from '@emotion/styled';

// 상자 가운데(flex)로 맞추면 한글 글자의 실제 높이와 어긋나서, 글자 기준선에서 내려 둔 높이로 맞춘다
const Svg = styled.svg`
  display: inline-block;
  width: 18px;
  height: 18px;
  vertical-align: -0.2em;
  transition: transform 0.2s ease;
`;

function ChevronRightIcon() {
  return (
    <Svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 5.5L15.5 12L9 18.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export default ChevronRightIcon;
