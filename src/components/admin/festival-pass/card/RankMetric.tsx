import styled from '@emotion/styled';
import type { BenchmarkGroup } from '@@types/festivalPass';
import PassBadge from '@components/admin/festival-pass/common/PassBadge';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { getPercentLabel } from '@utils/festivalPass';
import { formatAverageCurrency } from '@utils/formatNumber';
import RankBars from './RankBars';

const Container = styled.div`
  flex: 1;
  min-width: 0;
  gap: 12px;
  ${colFlex()}
`;

const Header = styled.div`
  ${rowFlex({ justify: 'space-between', align: 'flex-end' })}
`;

const Label = styled.span`
  color: ${FestivalPassColor.SUB_TEXT};
  font-size: 14px;
`;

const RankRow = styled.div`
  gap: 10px;
  font-size: 16px;
  ${rowFlex({ align: 'baseline' })}
`;

const Rank = styled.strong`
  color: ${Color.KIO_ORANGE};
  font-size: 36px;
  line-height: 1.3;
`;

const ValueGroup = styled.div`
  padding-bottom: 4px;
  gap: 4px;
  ${colFlex({ align: 'end' })}
`;

const Value = styled.strong`
  font-size: 20px;
`;

const Difference = styled.span<{ isHigher: boolean }>`
  color: ${({ isHigher }) => (isHigher ? FestivalPassColor.GOOD : FestivalPassColor.SUB_TEXT)};
  font-size: 14px;
`;

const Footnote = styled.p`
  margin: 4px 0 0;
  color: ${FestivalPassColor.SUB_TEXT};
  font-size: 14px;
`;

const FootnoteValue = styled.strong`
  margin-left: 6px;
  color: ${FestivalPassColor.TEXT};
`;

function getDifferenceLabel(difference: number): string {
  if (difference === 0) return '중간 순위 주점과 같음';
  return `중간 순위 주점보다 ${formatAverageCurrency(Math.abs(difference))} ${difference > 0 ? '높음' : '낮음'}`;
}

interface RankMetricProps {
  label: string;
  value: number;
  group: BenchmarkGroup | undefined;
  allTimeGroup: BenchmarkGroup | undefined;
  oursLabel: string;
}

function RankMetric({ label, value, group, allTimeGroup, oursLabel }: RankMetricProps) {
  const percentLabel = group && getPercentLabel(group);
  const allTimePercentLabel = allTimeGroup && getPercentLabel(allTimeGroup);
  // 비교할 주점이 적어 퍼센트가 없을 때는 중간 순위와의 차이도 뜻이 없다
  const difference = (percentLabel && group?.differenceFromMedian) ?? null;

  return (
    <Container>
      <Header>
        <div>
          <Label>{label}</Label>
          {group && (
            <RankRow>
              {group.workspaceCount}곳 중 <Rank>{group.rank}등</Rank>
              {percentLabel && <PassBadge tone={group.side === 'TOP' ? 'tint' : 'muted'}>{percentLabel}</PassBadge>}
            </RankRow>
          )}
        </div>
        <ValueGroup>
          <Value>{formatAverageCurrency(value)}</Value>
          {typeof difference === 'number' && <Difference isHigher={difference > 0}>{getDifferenceLabel(difference)}</Difference>}
        </ValueGroup>
      </Header>
      {group?.rank && group.workspaceCount && <RankBars rank={group.rank} count={group.workspaceCount} oursLabel={oursLabel} />}
      {allTimeGroup && allTimeGroup !== group && (
        <Footnote>
          역대 주점 {allTimeGroup.workspaceCount}곳 중에서는
          <FootnoteValue>{[`${allTimeGroup.rank}등`, allTimePercentLabel].filter(Boolean).join(' · ')}</FootnoteValue>
        </Footnote>
      )}
    </Container>
  );
}

export default RankMetric;
