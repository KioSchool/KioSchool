import styled from '@emotion/styled';
import type { BenchmarkMetric, SoldOutDay } from '@@types/festivalPass';
import SectionCard from '@components/admin/festival-pass/common/SectionCard';
import { FestivalPassColor } from '@resources/colors';
import { formatDayLabel, formatDigitalClock } from '@utils/festivalPassTime';
import { formatCurrency, formatManwon, formatNumber } from '@utils/formatNumber';
import type { DayRecord } from '@utils/settlementReport';
import DayRankCell from './DayRankCell';

const EMPTY_LABEL = '없음';

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 16px;
  text-align: left;

  th {
    width: 170px;
    padding: 0 12px 14px 0;
    border-bottom: 1px solid ${FestivalPassColor.LINE};
    color: ${FestivalPassColor.CAPTION};
    font-size: 14px;
    font-weight: 400;
  }

  th:nth-of-type(-n + 2) {
    width: 130px;
  }

  th:nth-of-type(4),
  th:last-of-type {
    width: auto;
  }

  td {
    padding: 18px 12px 18px 0;
    border-bottom: 1px solid ${FestivalPassColor.LINE};
  }

  tbody tr:last-of-type td {
    padding-bottom: 0;
    border-bottom: none;
  }
`;

const getSoldOutLabel = (day: SoldOutDay | undefined): string =>
  day?.items.map(({ name, soldOutAt }) => `${name} ${formatDigitalClock(soldOutAt)}`).join(', ') || EMPTY_LABEL;

const getMissedLabel = (day: SoldOutDay | undefined): string => (day?.missedRevenue ? `약 ${formatManwon(day.missedRevenue)}` : EMPTY_LABEL);

interface DailyRecordCardProps {
  workspaceId: number;
  records: DayRecord[];
  soldOutDays: SoldOutDay[];
  // 하루짜리 축제는 이미 받은 순위를 다시 부르지 않는다
  metrics: BenchmarkMetric[] | null;
}

function DailyRecordCard({ workspaceId, records, soldOutDays, metrics }: DailyRecordCardProps) {
  return (
    <SectionCard title="날짜별 기록">
      <Table>
        <thead>
          <tr>
            <th>날짜</th>
            <th>주문</th>
            <th>매출</th>
            <th>품절된 메뉴</th>
            <th>품절로 놓친 금액</th>
            <th>평균 테이블 매출 순위 (그날)</th>
          </tr>
        </thead>
        <tbody>
          {records.map(({ date, orderCount, revenue }) => {
            const soldOutDay = soldOutDays.find((day) => day.date === date);
            return (
              <tr key={date}>
                <td>{formatDayLabel(date)}</td>
                <td>{formatNumber(orderCount)}건</td>
                <td>
                  <strong>{formatCurrency(revenue)}</strong>
                </td>
                <td>{getSoldOutLabel(soldOutDay)}</td>
                <td>
                  <strong>{getMissedLabel(soldOutDay)}</strong>
                </td>
                <DayRankCell workspaceId={workspaceId} date={date} metrics={metrics} />
              </tr>
            );
          })}
        </tbody>
      </Table>
    </SectionCard>
  );
}

export default DailyRecordCard;
