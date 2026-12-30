import { useState } from 'react';
import styled from '@emotion/styled';
import type { BenchmarkGroup, BenchmarkMetric } from '@@types/festivalPass';
import CardMessage from '@components/admin/festival-pass/common/CardMessage';
import SectionCard from '@components/admin/festival-pass/common/SectionCard';
import SegmentTabs, { SegmentTab } from '@components/admin/festival-pass/common/SegmentTabs';
import { MIN_PEER_COUNT } from '@constants/festivalPass';
import { FestivalPassColor } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import { findGroup, findMetric, getUnavailableLabel, pickRankGroup } from '@utils/festivalPass';
import RankMetric from './RankMetric';
import TipBox from './TipBox';

type RankGroupType = BenchmarkGroup['group'];

const Row = styled.div`
  gap: 56px;
  ${rowFlex()}
`;

const Caption = styled.p`
  margin: -8px 0 0;
  color: ${FestivalPassColor.CAPTION};
  font-size: 13px;
`;

function getTabs(sameDayLabel: string, sameDay: BenchmarkGroup | undefined, allTime: BenchmarkGroup | undefined): SegmentTab<RankGroupType>[] {
  const tabs: SegmentTab<RankGroupType>[] = [];
  if (sameDay) tabs.push({ value: 'SAME_DAY', label: `${sameDayLabel} 영업한 주점 ${sameDay.workspaceCount}곳` });
  if (allTime) tabs.push({ value: 'ALL_TIME', label: `역대 주점 ${allTime.workspaceCount}곳` });
  return tabs;
}

interface RankingCardProps {
  metrics: BenchmarkMetric[];
  sameDayLabel: string;
  showsTip: boolean;
  isExample?: boolean;
}

function RankingCard({ metrics, sameDayLabel, showsTip, isExample = false }: RankingCardProps) {
  const revenueMetric = findMetric(metrics, 'REVENUE_PER_USED_TABLE');
  const orderMetric = findMetric(metrics, 'AVERAGE_ORDER_AMOUNT');
  const defaultGroup = pickRankGroup(revenueMetric) ?? pickRankGroup(orderMetric);
  const [selectedGroup, setSelectedGroup] = useState<RankGroupType | null>(null);
  const activeGroup = selectedGroup ?? defaultGroup?.group;

  if (!activeGroup) {
    return (
      <SectionCard title="다른 주점과 비교한 우리 순위">
        <CardMessage>{getUnavailableLabel(revenueMetric?.unavailableReason ?? 'NOT_ENOUGH_PEERS')}</CardMessage>
      </SectionCard>
    );
  }

  const tabMetric = findGroup(revenueMetric, activeGroup) ? revenueMetric : orderMetric;
  const peerCount = findGroup(tabMetric, activeGroup)?.workspaceCount ?? 0;
  const isAverageOrderLow = findGroup(orderMetric, activeGroup)?.side === 'BOTTOM';
  const rankedMetrics = [
    { label: '평균 테이블 매출', metric: revenueMetric },
    { label: '평균 주문 금액', metric: orderMetric },
  ];

  return (
    <SectionCard
      title="다른 주점과 비교한 우리 순위"
      isExample={isExample}
      rightAction={
        <SegmentTabs
          tabs={getTabs(sameDayLabel, findGroup(tabMetric, 'SAME_DAY'), findGroup(tabMetric, 'ALL_TIME'))}
          value={activeGroup}
          onChange={setSelectedGroup}
          ariaLabel="비교할 주점"
        />
      }
    >
      {peerCount < MIN_PEER_COUNT ? (
        <TipBox>{`비교할 주점이 ${peerCount}곳뿐이에요. 순위는 참고만 해 주세요.`}</TipBox>
      ) : (
        <Caption>막대 하나가 주점 한 곳이에요. 높이는 순위예요.</Caption>
      )}
      <Row>
        {rankedMetrics.map(
          ({ label, metric }) =>
            metric &&
            metric.value !== null && (
              <RankMetric
                key={label}
                label={label}
                value={metric.value}
                group={findGroup(metric, activeGroup)}
                allTimeGroup={findGroup(metric, 'ALL_TIME')}
                oursLabel={isExample ? '예시 주점' : '우리'}
              />
            ),
        )}
      </Row>
      {showsTip && isAverageOrderLow && <TipBox>평균 주문 금액이 낮은 편이에요. 세트 메뉴를 추천드려요.</TipBox>}
    </SectionCard>
  );
}

export default RankingCard;
