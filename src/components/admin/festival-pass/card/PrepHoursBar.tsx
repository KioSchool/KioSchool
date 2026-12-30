import styled from '@emotion/styled';
import { FESTIVAL_PASS_FEATURE } from '@constants/analytics';
import type { PrepQuantities } from '@@types/festivalPass';
import { FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import PassSelect from '@components/admin/festival-pass/common/PassSelect';
import { formatMinutesToTime } from '@utils/formatDate';
import { formatClock, getBusinessDaySlots, getMinutesBetween } from '@utils/festivalPassTime';
import type { PrepHours } from './PrepCard';

const TIME_SELECT_WIDTH = 158;

const Container = styled.div`
  padding: 18px 24px;
  border-radius: 16px;
  background: ${FestivalPassColor.SURFACE};
  display: grid;
  grid-template-columns: 309px 368px 1fr;
  align-items: start;
`;

const Column = styled.div`
  gap: 4px;
  ${colFlex()}
`;

const Label = styled.span<{ isAccent?: boolean }>`
  color: ${({ isAccent }) => (isAccent ? FestivalPassColor.ACCENT_TEXT : FestivalPassColor.CAPTION)};
  font-size: 13px;
  font-weight: ${({ isAccent }) => (isAccent ? 700 : 400)};
  line-height: 1.5;
`;

const Value = styled.strong<{ isAccent?: boolean }>`
  color: ${({ isAccent }) => (isAccent ? FestivalPassColor.ACCENT_TEXT : FestivalPassColor.TEXT)};
  font-size: 18px;
  line-height: 1.6;
`;

const Caption = styled.span`
  color: ${FestivalPassColor.CAPTION};
  font-size: 13px;
  line-height: 1.6;
`;

const SelectRow = styled.div`
  gap: 9px;
  color: ${FestivalPassColor.CAPTION};
  ${rowFlex({ align: 'center' })}
`;

interface HoursComparison {
  label: string;
  caption: string;
  isChanged: boolean;
}

function compareHours({ openAt, closeAt, base, estimates }: PrepQuantities, baseDayWord: string): HoursComparison | null {
  if (!base || !openAt || !closeAt) return null;

  const difference = getMinutesBetween(openAt, closeAt) - getMinutesBetween(base.openAt, base.closeAt);
  if (difference === 0) return { label: `${baseDayWord}와 같음`, caption: `${baseDayWord} 주문 ${base.orderCount}건 기준`, isChanged: false };

  const orderDifference = (estimates.lastBusinessDay?.orders ?? base.orderCount) - base.orderCount;
  const isLonger = difference > 0;
  return {
    label: `${formatMinutesToTime(Math.abs(difference))} ${isLonger ? '늘어남' : '줄어듦'}`,
    caption: `${baseDayWord} ${base.orderCount}건 ${isLonger ? '+ 늘어난' : '− 줄어든'} 시간 ${Math.abs(orderDifference)}건`,
    isChanged: true,
  };
}

const toTimeOptions = (slots: string[]) => slots.map((slot) => ({ value: slot, label: formatClock(slot) }));

interface PrepHoursBarProps {
  prep: PrepQuantities;
  baseDayWord: string;
  onHoursChange?: (hours: PrepHours) => void;
}

function PrepHoursBar({ prep, baseDayWord, onHoursChange }: PrepHoursBarProps) {
  const { date, base, openAt, closeAt } = prep;
  const comparison = compareHours(prep, baseDayWord);
  const slots = getBusinessDaySlots(date);

  return (
    <Container data-pass-feature={FESTIVAL_PASS_FEATURE.PREP_HOURS}>
      <Column>
        <Label>{baseDayWord} 영업시간</Label>
        <Value>{base ? `${formatClock(base.openAt)} ~ ${formatClock(base.closeAt)}` : '기록 없음'}</Value>
        <Caption>
          {base ? `첫 주문 ${formatClock(base.firstOrderAt)}, 마지막 주문 ${formatClock(base.lastOrderAt)}` : '첫날이라 아직 주문 기록이 없어요'}
        </Caption>
      </Column>
      {openAt && closeAt && (
        <Column>
          <Label isAccent>오늘 영업시간을 골라 주세요</Label>
          <SelectRow>
            <PassSelect
              width={TIME_SELECT_WIDTH}
              ariaLabel="여는 시각"
              value={openAt}
              options={toTimeOptions(slots.filter((slot) => slot < closeAt))}
              isHighlighted={comparison?.isChanged === true}
              onChange={onHoursChange && ((value) => onHoursChange({ openAt: value, closeAt }))}
            />
            ~
            <PassSelect
              width={TIME_SELECT_WIDTH}
              ariaLabel="닫는 시각"
              value={closeAt}
              options={toTimeOptions(slots.filter((slot) => slot > openAt))}
              isHighlighted={comparison?.isChanged === true}
              onChange={onHoursChange && ((value) => onHoursChange({ openAt, closeAt: value }))}
            />
          </SelectRow>
        </Column>
      )}
      {comparison && (
        <Column>
          <Label>{baseDayWord}와 비교</Label>
          <Value isAccent={comparison.isChanged}>{comparison.label}</Value>
          <Caption>{comparison.caption}</Caption>
        </Column>
      )}
    </Container>
  );
}

export default PrepHoursBar;
