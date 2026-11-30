import styled from '@emotion/styled';

const Svg = styled.svg`
  width: 18px;
  height: 18px;
  flex: none;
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
