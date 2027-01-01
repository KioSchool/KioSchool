import { useRef, useState } from 'react';
import styled from '@emotion/styled';
import { ko } from 'date-fns/locale';
import { differenceInCalendarDays, eachDayOfInterval, parseISO } from 'date-fns';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { toast } from 'react-toastify';
import PassButton from '@components/admin/festival-pass/common/PassButton';
import CustomDatePickerHeader from '@components/common/date-picker/CustomDatePickerHeader';
import { FESTIVAL_DATE_POPOVER_WIDTH, MAX_OPERATING_DAYS, OPERATING_DAYS_RANGE } from '@constants/festivalPass';
import useClickOutside from '@hooks/common/useClickOutside';
import useApi from '@hooks/useApi';
import { Color, FestivalPassColor } from '@resources/colors';
import { datePickerCalendarStyles } from '@styles/datePickerStyles';
import { rowFlex } from '@styles/flexStyles';
import { notifyActionFailure } from '@utils/actionFailure';
import { addDaysToDate, formatDateRangeLabel } from '@utils/festivalPassTime';
import { formatDateToYmd } from '@utils/formatDate';

const Container = styled.div`
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  z-index: 20;
  width: ${FESTIVAL_DATE_POPOVER_WIDTH}px;
  box-sizing: border-box;
  padding: 24px;
  border: 1px solid ${FestivalPassColor.LINE};
  border-radius: 16px;
  background: ${Color.WHITE};
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.14);
`;

const Title = styled.h2`
  margin: 0 0 16px;
  font-size: 19px;
`;

// 달력 라이브러리가 달을 float로 띄워서 감싸지 않으면 아래 줄이 달력 옆으로 붙는다
const Calendar = styled.div`
  display: flow-root;
  ${datePickerCalendarStyles}

  .react-datepicker__day:not(.react-datepicker__day--disabled):not(.react-datepicker__day--outside-month) {
    font-weight: 700;
  }
`;

const Footer = styled.div`
  min-height: 36px;
  margin-top: 16px;
  font-size: 15px;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const Hint = styled.span`
  color: ${FestivalPassColor.CAPTION};
  font-size: 14px;
`;

interface FestivalDatePopoverProps {
  workspaceId: number;
  today: string;
  onClose: () => void;
  onSaved: () => void;
}

function FestivalDatePopover({ workspaceId, today, onClose, onSaved }: FestivalDatePopoverProps) {
  const { adminApi } = useApi();
  const containerRef = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState<[Date | null, Date | null]>([null, null]);
  const [isSaving, setIsSaving] = useState(false);
  const [startDate, endDate] = range;
  const isTooLong = startDate !== null && endDate !== null && differenceInCalendarDays(endDate, startDate) >= MAX_OPERATING_DAYS;
  const lastSelectedDate = endDate ?? startDate;
  const canSave = startDate !== null && !isTooLong;

  useClickOutside(containerRef, onClose);

  const handleSave = () => {
    if (!startDate || !lastSelectedDate) return;
    setIsSaving(true);
    adminApi
      .put(`/workspace/${workspaceId}/operating-days`, { dates: eachDayOfInterval({ start: startDate, end: lastSelectedDate }).map(formatDateToYmd) })
      .then(() => {
        toast.success('축제 날짜를 저장했어요.');
        onSaved();
      })
      .catch((error) => {
        setIsSaving(false);
        notifyActionFailure(error, '축제 날짜를 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.');
      });
  };

  const renderSelection = () => {
    if (isTooLong) return <Hint>축제는 {MAX_OPERATING_DAYS}일까지 고를 수 있어요</Hint>;
    if (!startDate || !lastSelectedDate) return <Hint>시작하는 날과 끝나는 날을 골라 주세요</Hint>;
    return <strong>{formatDateRangeLabel(formatDateToYmd(startDate), formatDateToYmd(lastSelectedDate))}</strong>;
  };

  return (
    <Container ref={containerRef} role="dialog" aria-label="축제 날짜 입력">
      <Title>축제는 언제 하나요?</Title>
      <Calendar>
        <DatePicker
          selected={startDate}
          startDate={startDate}
          endDate={endDate}
          onChange={setRange}
          minDate={parseISO(today)}
          maxDate={parseISO(addDaysToDate(today, OPERATING_DAYS_RANGE))}
          selectsRange
          inline
          renderCustomHeader={CustomDatePickerHeader}
          locale={ko}
        />
      </Calendar>
      <Footer>
        {renderSelection()}
        <PassButton width={92} height={36} disabled={!canSave} isLoading={isSaving} onClick={handleSave}>
          저장하기
        </PassButton>
      </Footer>
    </Container>
  );
}

export default FestivalDatePopover;
