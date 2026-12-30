import styled from '@emotion/styled';
import { Color, FestivalPassColor } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

const PERCENT = 100;
const LAST_BAR_PERCENT = 25;
const FEW_BARS_LAST_PERCENT = 60;
const FEW_BARS = 10;
const BAR_CENTER = 0.5;
const DENSE_BARS = 60;
// 우리 자리가 양끝에 가까우면 '우리' 글자가 '1등', '꼴등' 글자와 겹친다
const EDGE_PERCENT = 12;

const Container = styled.div``;

const Chart = styled.div<{ gap: number }>`
  height: 88px;
  gap: ${({ gap }) => gap}px;
  border-bottom: 1px solid ${FestivalPassColor.BAR_LIGHT};
  ${rowFlex({ align: 'flex-end' })}
`;

const Bar = styled.span<{ heightPercent: number; isOurs: boolean; isDense: boolean }>`
  flex: 1;
  min-width: ${({ isOurs, isDense }) => (isOurs && isDense ? 5 : 0)}px;
  height: ${({ heightPercent }) => heightPercent}%;
  border-radius: ${({ isDense }) => (isDense ? 0 : '4px 4px 0 0')};
  background: ${({ isOurs }) => (isOurs ? Color.KIO_ORANGE : FestivalPassColor.BAR_LIGHT)};
`;

const Axis = styled.div`
  position: relative;
  height: 20px;
  margin-top: 8px;
  color: ${FestivalPassColor.CAPTION};
  font-size: 13px;
  ${rowFlex({ justify: 'space-between' })}
`;

const OursLabel = styled.strong<{ percent: number }>`
  position: absolute;
  left: ${({ percent }) => percent}%;
  color: ${FestivalPassColor.ACCENT_TEXT};
  white-space: nowrap;
  transform: translateX(-50%);
`;

function getGap(count: number): number {
  if (count <= FEW_BARS) return 20;
  return count > DENSE_BARS ? 1 : 3;
}

interface RankBarsProps {
  rank: number;
  count: number;
  oursLabel: string;
}

function RankBars({ rank, count, oursLabel }: RankBarsProps) {
  const lastPercent = count <= FEW_BARS ? FEW_BARS_LAST_PERCENT : LAST_BAR_PERCENT;
  const getHeight = (index: number) => PERCENT - ((PERCENT - lastPercent) * index) / Math.max(1, count - 1);
  const oursPercent = ((rank - BAR_CENTER) / count) * PERCENT;

  return (
    <Container>
      <Chart gap={getGap(count)} role="img" aria-label={`${count}곳 중 ${rank}등`}>
        {Array.from({ length: count }, (_, index) => (
          <Bar key={index} heightPercent={getHeight(index)} isOurs={index + 1 === rank} isDense={count > DENSE_BARS} />
        ))}
      </Chart>
      <Axis>
        <span>{oursPercent > EDGE_PERCENT && '1등'}</span>
        <OursLabel percent={oursPercent}>{oursLabel}</OursLabel>
        <span>{oursPercent < PERCENT - EDGE_PERCENT && `${count}등`}</span>
      </Axis>
    </Container>
  );
}

export default RankBars;
