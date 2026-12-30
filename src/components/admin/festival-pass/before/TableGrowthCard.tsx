import styled from '@emotion/styled';
import type { DailySalesComparison } from '@@types/festivalPass';
import SectionCard from '@components/admin/festival-pass/common/SectionCard';
import { FestivalPassColor } from '@resources/colors';
import { toPercent } from '@utils/festivalPass';
import BarComparison from './BarComparison';

const Headline = styled.p`
  margin: -8px 0 0;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.4;
`;

const Accent = styled.span`
  color: ${FestivalPassColor.ACCENT_TEXT};
`;

interface TableGrowthCardProps {
  growth: DailySalesComparison['lastDayGrowth'];
}

function TableGrowthCard({ growth }: TableGrowthCardProps) {
  const { moreTables, sameTables, moreTablesCount, sameTablesCount } = growth;
  const morePercent = toPercent(moreTables);
  const samePercent = toPercent(sameTables);

  return (
    <SectionCard title="테이블이 거의 찬 주점의 마지막 날">
      <Headline>
        테이블을 더 놓은 곳은
        <br />
        매출이 <Accent>{morePercent}%</Accent> 늘었어요
      </Headline>
      <BarComparison
        bars={[
          { label: `더 놓은 주점 ${moreTablesCount}곳`, value: morePercent, valueLabel: `${morePercent}%` },
          { label: `그대로 둔 주점 ${sameTablesCount}곳`, value: samePercent, valueLabel: `${samePercent}%` },
        ]}
      />
    </SectionCard>
  );
}

export default TableGrowthCard;
