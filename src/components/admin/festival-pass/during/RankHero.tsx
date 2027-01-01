import styled from '@emotion/styled';
import type { BenchmarkGroup, BenchmarkMetric } from '@@types/festivalPass';
import { getMedianDifference, getPercentLabel, toPercent } from '@utils/festivalPass';
import DarkHero from './DarkHero';
import HeroAccent from './HeroAccent';
import HeroFacts, { HeroFact } from './HeroFacts';

const PercentLabel = styled.span`
  white-space: nowrap;
`;

interface OrderChange {
  subtitle: string;
  description: string;
}

const getChangeWord = (percent: number): string => (percent < 0 ? '줄었' : '늘었');

/** 첫날과 비교한 주문 수가 다른 주점보다 나을 때만 말한다 */
function getOrderChange(metric: BenchmarkMetric | undefined): OrderChange | null {
  const difference = getMedianDifference(metric);
  if (!metric || metric.value === null || difference === null || difference <= 0) return null;

  const ours = toPercent(metric.value);
  const others = toPercent(metric.value - difference);
  if (ours === others) return null;

  const isSameDirection = ours < 0 === others < 0;
  const oursLabel = isSameDirection ? `${Math.abs(ours)}%` : `${Math.abs(ours)}% ${getChangeWord(ours)}고`;
  return {
    subtitle: ours < 0 ? '다른 주점보다 주문 수가 덜 줄었어요' : '다른 주점보다 주문 수가 더 늘었어요',
    description: `첫날과 비교해 우리는 ${oursLabel}, 다른 주점은 보통 ${Math.abs(others)}% ${getChangeWord(others)}어요.`,
  };
}

interface RankHeroProps {
  group: BenchmarkGroup;
  orderChangeMetric: BenchmarkMetric | undefined;
  dayWord: string;
  hasSoldOut: boolean;
  facts: HeroFact[];
}

function RankHero({ group, orderChangeMetric, dayWord, hasSoldOut, facts }: RankHeroProps) {
  const orderChange = getOrderChange(orderChangeMetric);
  const isAllTime = group.group === 'ALL_TIME';
  const peerLabel = isAllTime ? `역대 주점 ${group.workspaceCount}곳` : `${group.workspaceCount}곳`;
  const soldOutLine = hasSoldOut ? null : '품절된 메뉴도 없었어요.';
  const fallbackLine = `${isAllTime ? '지금까지' : dayWord} 영업한 주점들과 비교한 순위예요.`;

  return (
    <DarkHero
      title={
        <span>
          {dayWord} 평균 테이블 매출은
          <br />
          {peerLabel} 중 <HeroAccent>{group.rank}등</HeroAccent>, <PercentLabel>{getPercentLabel(group)}예요</PercentLabel>
        </span>
      }
      subtitle={orderChange?.subtitle}
      description={[orderChange?.description ?? fallbackLine, soldOutLine].filter(Boolean).join('\n')}
    >
      <HeroFacts facts={facts} />
    </DarkHero>
  );
}

export default RankHero;
