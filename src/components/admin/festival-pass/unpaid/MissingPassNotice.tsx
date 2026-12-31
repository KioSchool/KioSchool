import { useState } from 'react';
import styled from '@emotion/styled';
import type { Festival } from '@@types/festivalPass';
import PassButton from '@components/admin/festival-pass/common/PassButton';
import FestivalDatePopover from '@components/admin/festival-pass/layout/FestivalDatePopover';
import { FESTIVAL_DATE_POPOVER_WIDTH } from '@constants/festivalPass';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import { formatMonthDay } from '@utils/festivalPassTime';

const Container = styled.div`
  gap: 8px;
  ${colFlex({ align: 'start' })}
`;

const Title = styled.strong`
  color: ${Color.WHITE};
  font-size: 22px;
  line-height: 1.45;
`;

const Description = styled.p`
  margin: 0 0 16px;
  color: ${FestivalPassColor.DARK_TEXT};
  font-size: 15px;
  line-height: 1.6;
`;

// 달력 창이 오른쪽 끝에 맞춰 열려서, 폭을 같게 두어 버튼의 왼쪽과 맞춘다
const DateEditor = styled.div`
  position: relative;
  width: ${FESTIVAL_DATE_POPOVER_WIDTH}px;
`;

interface MissingPassNoticeProps {
  workspaceId: number;
  festival: Festival;
  expiresOn: string;
  today: string;
  onDatesSaved: () => void;
}

/** 날짜를 잘못 적어 여기로 왔을 수도 있어서 날짜를 바꾸는 버튼을 함께 둔다 */
function MissingPassNotice({ workspaceId, festival, expiresOn, today, onDatesSaved }: MissingPassNoticeProps) {
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  return (
    <Container>
      <Title>{formatMonthDay(festival.startDate)} 축제에 맞는 패스는 아직 없어요</Title>
      <Description>지금 파는 패스는 {formatMonthDay(expiresOn)}까지 하는 축제에 쓸 수 있어요.</Description>
      <DateEditor>
        <PassButton width={180} height={48} font={16} aria-expanded={isPopoverOpen} onClick={() => setIsPopoverOpen(true)}>
          축제 날짜 바꾸기
        </PassButton>
        {isPopoverOpen && (
          <FestivalDatePopover
            workspaceId={workspaceId}
            today={today}
            onClose={() => setIsPopoverOpen(false)}
            onSaved={() => {
              setIsPopoverOpen(false);
              onDatesSaved();
            }}
          />
        )}
      </DateEditor>
    </Container>
  );
}

export default MissingPassNotice;
