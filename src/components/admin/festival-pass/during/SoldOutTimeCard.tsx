import styled from '@emotion/styled';
import type { HalfHourlyMenuSale } from '@@types/festivalPass';
import CardMessage from '@components/admin/festival-pass/common/CardMessage';
import useFestivalPassFetch from '@hooks/admin/useFestivalPassFetch';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import { addOneHour, formatClockRange, formatHalfHourClock } from '@utils/festivalPassTime';
import { withSubjectParticle } from '@utils/koreanParticle';
import { findBusiestHour, mergeSalesSlots, ShortageItem } from '@utils/soldOut';
import SoldOutChart from './SoldOutChart';

const PERCENT = 100;
const HALF_RANGE = { from: 45, until: 55 };

const Container = styled.aside`
  flex-shrink: 0;
  width: 372px;
  min-height: 410px;
  box-sizing: border-box;
  padding: 24px;
  gap: 6px;
  border-radius: 20px;
  background: ${Color.WHITE};
  color: ${FestivalPassColor.TEXT};
  ${colFlex()}
`;

const Title = styled.strong`
  font-size: 16px;
`;

const Busiest = styled.strong`
  color: ${Color.KIO_ORANGE};
  font-size: 26px;
  line-height: 1.4;
`;

const Caption = styled.span`
  color: ${FestivalPassColor.SUB_TEXT};
  font-size: 14px;
`;

const Tip = styled.div`
  margin-top: 12px;
  padding-top: 18px;
  gap: 6px;
  border-top: 1px solid ${FestivalPassColor.LINE};
  color: ${FestivalPassColor.CAPTION};
  font-size: 13px;
  line-height: 1.4;
  ${colFlex()}
`;

const TipTitle = styled.strong`
  color: ${FestivalPassColor.TEXT};
  font-size: 16px;
`;

function getShareLabel(quantity: number, soldQuantity: number): string {
  const percent = Math.round((quantity / soldQuantity) * PERCENT);
  const isHalf = percent >= HALF_RANGE.from && percent <= HALF_RANGE.until;
  return isHalf ? '절반' : `${percent}%`;
}

interface SoldOutTimeCardProps {
  workspaceId: number;
  recordDate: string;
  dayWord: string;
  item: ShortageItem;
  isToday: boolean;
}

function SoldOutTimeCard({ workspaceId, recordDate, dayWord, item, isToday }: SoldOutTimeCardProps) {
  const { data, hasError, refetch } = useFestivalPassFetch<{ menus: HalfHourlyMenuSale[] }>('/menu-sales/half-hourly', { workspaceId, date: recordDate });
  const title = `${dayWord} ${withSubjectParticle(item.name)} 팔린 시간`;

  if (!data) {
    return (
      <Container>
        <Title>{title}</Title>
        {hasError && <CardMessage onRetry={refetch}>기록을 불러오지 못했어요.</CardMessage>}
      </Container>
    );
  }

  const soldSlots = data.menus.find(({ productId }) => productId === item.productId)?.slots ?? [];
  const slots = mergeSalesSlots(soldSlots, item.missedSlots);
  const busiestHour = findBusiestHour(slots);
  const busiestStart = busiestHour && slots[busiestHour.startIndex].startAt;

  return (
    <Container>
      <Title>{title}</Title>
      {busiestHour && busiestStart && (
        <Busiest>
          {formatClockRange(busiestStart, addOneHour(busiestStart))}에 {busiestHour.quantity}개
        </Busiest>
      )}
      {busiestHour && (
        <Caption>
          {dayWord} 판 {item.soldQuantity}개 중 {getShareLabel(busiestHour.quantity, item.soldQuantity)}
        </Caption>
      )}
      <SoldOutChart slots={slots} busiestHour={busiestHour} soldOutAt={item.soldOutAt} />
      <Tip>
        {isToday && busiestStart && <TipTitle>{formatHalfHourClock(busiestStart)} 전에 넉넉히 준비하는 걸 추천드려요</TipTitle>}
        점선은 품절로 못 판 개수
        <br />
        모두 더하면 약 {item.shortageQuantity}개
      </Tip>
    </Container>
  );
}

export default SoldOutTimeCard;
