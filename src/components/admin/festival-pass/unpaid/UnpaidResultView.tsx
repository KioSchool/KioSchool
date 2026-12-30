import styled from '@emotion/styled';
import type { Festival, MenuSales } from '@@types/festivalPass';
import type { DailyStatistics } from '@@types/index';
import RecapUnpaidHero from '@components/admin/festival-pass/recap/RecapUnpaidHero';
import ViewStack from '@components/admin/festival-pass/layout/ViewStack';
import useFestivalPassFetch from '@hooks/admin/useFestivalPassFetch';
import { FestivalPassColor } from '@resources/colors';
import { formatDigitalClock, formatDayLabel, formatMonthDay } from '@utils/festivalPassTime';
import { formatAverageCurrency, formatCurrency, formatNumber } from '@utils/formatNumber';
import { DayRecord, getDayRecords } from '@utils/settlementReport';
import FreeRecord, { FreeRecordStat } from './FreeRecord';
import WaitingHero from './WaitingHero';
import type { UnpaidOffer } from './unpaidOffer';

const WAITING_TITLE_LINES = [{ text: '가장 많이 팔린' }, { text: '메뉴는 ', accent: '뭘까요?' }];

const SettlementNotice = styled.section`
  padding: 24px 28px;
  border-radius: 20px;
  background: ${FestivalPassColor.SURFACE};
  color: ${FestivalPassColor.TEXT};
`;

const NoticeTitle = styled.h2`
  margin: 0;
  font-size: 18px;
  line-height: 1.5;
`;

const NoticeText = styled.p`
  margin: 0;
  color: ${FestivalPassColor.SUB_TEXT};
  font-size: 14px;
  line-height: 1.5;
`;

const getBestDay = (records: DayRecord[]): DayRecord => records.reduce((best, record) => (record.revenue > best.revenue ? record : best));

interface UnpaidResultViewProps {
  workspaceId: number;
  festival: Festival;
  unpaidOffer: UnpaidOffer;
}

function UnpaidResultView({ workspaceId, festival, unpaidOffer }: UnpaidResultViewProps) {
  const { startDate, endDate, days } = festival;
  const isOneDay = days.length === 1;
  const menuSales = useFestivalPassFetch<MenuSales>('/menu-sales', { workspaceId, startDate, endDate });
  const statistics = useFestivalPassFetch<DailyStatistics>(isOneDay ? '/statistics' : null, { workspaceId, date: startDate });

  const records = menuSales.data ? getDayRecords(menuSales.data, days) : [];
  const orderCount = records.reduce((sum, record) => sum + record.orderCount, 0);
  const revenue = records.reduce((sum, record) => sum + record.revenue, 0);
  const lastOrderAt = statistics.data?.lastOrderAt;
  const middleStat = (): FreeRecordStat => {
    if (isOneDay) return { label: '마지막 주문', value: lastOrderAt ? formatDigitalClock(lastOrderAt) : '-' };
    return { label: '가장 많이 판 날', value: formatDayLabel(getBestDay(records).date) };
  };

  const { expiresOn, offer, isOwner, depositStatus, onStart } = unpaidOffer;
  const note = expiresOn ? `한 번 결제하면 ${formatMonthDay(expiresOn)}이 지나도 계속 볼 수 있어요` : undefined;

  return (
    <ViewStack>
      {depositStatus ? (
        <WaitingHero badge="축제 RECAP" titleLines={WAITING_TITLE_LINES} description="입금이 확인되면 RECAP과 결산을 볼 수 있습니다.">
          {depositStatus}
        </WaitingHero>
      ) : (
        <RecapUnpaidHero offer={offer} isOwner={isOwner} note={note} onStart={onStart} />
      )}
      {records.length > 0 && (
        <FreeRecord
          title={isOneDay ? '하루 기록' : `${days.length}일 기록`}
          stats={[
            { label: '매출', value: formatCurrency(revenue) },
            { label: '주문', value: `${formatNumber(orderCount)}건` },
            middleStat(),
            { label: '평균 주문 금액', value: orderCount > 0 ? formatAverageCurrency(revenue / orderCount) : '-' },
          ]}
        />
      )}
      <SettlementNotice>
        <NoticeTitle>결산도 할 수 있어요</NoticeTitle>
        <NoticeText>매출에서 지출을 빼고 남은 돈을 계산해 드려요.</NoticeText>
      </SettlementNotice>
    </ViewStack>
  );
}

export default UnpaidResultView;
