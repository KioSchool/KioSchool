import styled from '@emotion/styled';
import { MAX_RANK_BARS } from '@constants/festivalPass';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

const BAR_MAX_PERCENT = 100;
const BAR_MIN_PERCENT = 25;

const Card = styled.div`
  position: relative;
  width: 500px;
  height: 392px;
  box-sizing: border-box;
  padding: 32px;
  gap: 24px;
  border-radius: 24px;
  background: ${Color.WHITE};
  color: ${FestivalPassColor.TEXT};
  ${colFlex()}
`;

const Title = styled.strong`
  font-size: 18px;
  line-height: 1.4;
`;

const Chart = styled.div`
  flex: 1;
  gap: 3px;
  ${rowFlex({ align: 'flex-end' })}
`;

const Bar = styled.span<{ heightPercent: number }>`
  flex: 1;
  height: ${({ heightPercent }) => heightPercent}%;
  border-radius: 2px 2px 0 0;
  background: ${FestivalPassColor.BAR};
`;

const Bubble = styled.span`
  position: absolute;
  top: 54%;
  left: 50%;
  padding: 8px 20px;
  border-radius: 100px;
  background: ${Color.KIO_ORANGE};
  color: ${Color.WHITE};
  font-size: 16px;
  font-weight: 700;
  white-space: nowrap;
  transform: translateX(-50%);
`;

const AxisRow = styled.div`
  margin-top: -12px;
  color: ${FestivalPassColor.CAPTION};
  font-size: 14px;
  ${rowFlex({ justify: 'space-between' })}
`;

const Edge = styled.span``;

interface RankTeaserProps {
  title: string;
  workspaceCount: number;
}

function RankTeaser({ title, workspaceCount }: RankTeaserProps) {
  const barCount = Math.min(workspaceCount, MAX_RANK_BARS);

  return (
    <Card>
      <Title>{title}</Title>
      <Chart aria-hidden="true">
        {Array.from({ length: barCount }, (_, index) => (
          <Bar key={index} heightPercent={BAR_MAX_PERCENT - ((BAR_MAX_PERCENT - BAR_MIN_PERCENT) * index) / Math.max(1, barCount - 1)} />
        ))}
      </Chart>
      <AxisRow>
        <Edge>1등</Edge>
        <Edge>{workspaceCount}등</Edge>
      </AxisRow>
      <Bubble>우리 주점은 몇 등일까요?</Bubble>
    </Card>
  );
}

export default RankTeaser;
