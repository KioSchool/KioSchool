import styled from '@emotion/styled';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

// 배경 이미지에 그려진 점을 덮으려고 바탕을 불투명하게 둔다
const Container = styled.div`
  position: absolute;
  right: 24px;
  bottom: 20px;
  height: 28px;
  box-sizing: border-box;
  padding: 0 14px;
  gap: 8px;
  border-radius: 100px;
  background: #3b3422;
  ${rowFlex({ align: 'center' })}
`;

const Dot = styled.button<{ isActive: boolean }>`
  width: ${({ isActive }) => (isActive ? 24 : 8)}px;
  height: 8px;
  padding: 0;
  border: none;
  border-radius: 4px;
  background: ${({ isActive }) => (isActive ? Color.WHITE : 'rgba(255, 255, 255, 0.5)')};
  cursor: pointer;
  transition: width 0.2s ease;
`;

interface SceneDotsProps {
  count: number;
  activeIndex: number;
  onSelect: (index: number) => void;
}

function SceneDots({ count, activeIndex, onSelect }: SceneDotsProps) {
  return (
    <Container>
      {Array.from({ length: count }, (_, index) => (
        <Dot key={index} type="button" aria-label={`${index + 1}번째 장면`} isActive={index === activeIndex} onClick={() => onSelect(index)} />
      ))}
    </Container>
  );
}

export default SceneDots;
