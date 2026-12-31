import styled from '@emotion/styled';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

const PERCENT = 100;

const Container = styled.div`
  gap: 14px;
  ${colFlex()}
`;

const Row = styled.div`
  margin-bottom: 6px;
  font-size: 15px;
  ${rowFlex({ justify: 'space-between' })}
`;

const Value = styled.strong<{ isAccent: boolean }>`
  color: ${({ isAccent }) => (isAccent ? FestivalPassColor.ACCENT_TEXT : FestivalPassColor.SUB_TEXT)};
`;

const Bar = styled.div<{ widthPercent: number; isAccent: boolean }>`
  width: ${({ widthPercent }) => widthPercent}%;
  height: 12px;
  border-radius: 6px;
  background: ${({ isAccent }) => (isAccent ? Color.KIO_ORANGE : '#a9b2bd')};
`;

const Item = styled.div``;

interface BarComparisonProps {
  bars: { label: string; value: number; valueLabel: string }[];
}

/** 첫 번째 막대를 강조한다 */
function BarComparison({ bars }: BarComparisonProps) {
  const maxValue = Math.max(1, ...bars.map(({ value }) => value));

  return (
    <Container>
      {bars.map(({ label, value, valueLabel }, index) => (
        <Item key={label}>
          <Row>
            {label} <Value isAccent={index === 0}>{valueLabel}</Value>
          </Row>
          <Bar widthPercent={(Math.max(0, value) / maxValue) * PERCENT} isAccent={index === 0} />
        </Item>
      ))}
    </Container>
  );
}

export default BarComparison;
