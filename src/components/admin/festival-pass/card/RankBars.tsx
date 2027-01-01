import styled from '@emotion/styled';
import { MAX_RANK_BARS } from '@constants/festivalPass';
import { Color, FestivalPassColor } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

const PERCENT = 100;
const LAST_BAR_PERCENT = 25;
const FEW_BARS_LAST_PERCENT = 60;
const FEW_BARS = 10;
const BAR_CENTER = 0.5;
// 우리 자리가 양끝에 가까우면 '우리' 글자가 '1등', '꼴등' 글자와 겹친다
const EDGE_PERCENT = 12;

const Container = styled.div``;

const Chart = styled.div<{ gap: number }>`
  height: 88px;
  gap: ${({ gap }) => gap}px;
  border-bottom: 1px solid ${FestivalPassColor.BAR_LIGHT};
  ${rowFlex({ align: 'flex-end' })}
`;

const Bar = styled.span<{ heightPercent: number; isOurs: boolean }>`
  flex: 1;
  height: ${({ heightPercent }) => heightPercent}%;
  border-radius: 4px 4px 0 0;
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

/** 우리 등수를 칠할 막대. 맨 앞과 맨 끝은 진짜 1등과 꼴등일 때만 칠한다 */
function getOursBar(rank: number, count: number, barCount: number): number {
  if (count === barCount || rank === 1) return rank;
  if (rank === count) return barCount;
  return Math.min(barCount - 1, Math.max(2, Math.ceil((rank / count) * barCount)));
}

interface RankBarsProps {
  rank: number;
  count: number;
  oursLabel: string;
}

function RankBars({ rank, count, oursLabel }: RankBarsProps) {
  const barCount = Math.min(count, MAX_RANK_BARS);
  const oursBar = getOursBar(rank, count, barCount);
  const lastPercent = count <= FEW_BARS ? FEW_BARS_LAST_PERCENT : LAST_BAR_PERCENT;
  const getHeight = (index: number) => PERCENT - ((PERCENT - lastPercent) * index) / Math.max(1, barCount - 1);
  const oursPercent = ((oursBar - BAR_CENTER) / barCount) * PERCENT;

  return (
    <Container>
      <Chart gap={count <= FEW_BARS ? 20 : 3} role="img" aria-label={`${count}곳 중 ${rank}등`}>
        {Array.from({ length: barCount }, (_, index) => (
          <Bar key={index} heightPercent={getHeight(index)} isOurs={index + 1 === oursBar} />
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
