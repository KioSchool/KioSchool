import styled from '@emotion/styled';

const SplitRow = styled.div<{ ratio?: string }>`
  width: 100%;
  display: grid;
  grid-template-columns: ${({ ratio = '1fr 1fr' }) => ratio};
  gap: 20px;

  & > * {
    min-width: 0;
  }

  & > *:only-child {
    grid-column: 1 / -1;
  }
`;

export default SplitRow;
