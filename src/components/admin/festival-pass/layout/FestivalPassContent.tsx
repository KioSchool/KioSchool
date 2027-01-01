import type { Festival } from '@@types/festivalPass';
import type { Workspace } from '@@types/index';
import UnpaidDayView from '@components/admin/festival-pass/unpaid/UnpaidDayView';
import UnpaidPrepView from '@components/admin/festival-pass/unpaid/UnpaidPrepView';
import UnpaidResultView from '@components/admin/festival-pass/unpaid/UnpaidResultView';
import type { UnpaidOffer } from '@components/admin/festival-pass/unpaid/unpaidOffer';
import { getDayWord, getPreviousFestivalDate } from '@utils/festivalPass';
import { FESTIVAL_PASS_TAB, FestivalPassTab } from '@utils/festivalPassTab';
import { formatShortDay } from '@utils/festivalPassTime';

interface FestivalPassContentProps {
  workspace: Workspace;
  festival: Festival | null;
  today: string;
  tab: FestivalPassTab;
  unpaidOffer: UnpaidOffer;
}

/** 오늘 탭은 어제 기록을 보고 오늘을 준비하는 화면이고, 지난 날짜 탭은 그날 기록만 본다 */
function FestivalPassContent({ workspace, festival, today, tab, unpaidOffer }: FestivalPassContentProps) {
  const prepView = <UnpaidPrepView workspace={workspace} unpaidOffer={unpaidOffer} />;

  if (!festival || tab === FESTIVAL_PASS_TAB.PREP) return prepView;

  if (tab === FESTIVAL_PASS_TAB.RESULT) return <UnpaidResultView workspaceId={workspace.id} festival={festival} unpaidOffer={unpaidOffer} />;

  const isToday = tab === today && festival.phase !== 'ENDED';
  const recordDate = isToday ? getPreviousFestivalDate(festival, tab) : tab;

  if (!recordDate) return prepView;

  const dayWord = isToday ? getDayWord(recordDate, today, formatShortDay(recordDate)) : formatShortDay(recordDate);
  return <UnpaidDayView workspace={workspace} recordDate={recordDate} dayWord={dayWord} unpaidOffer={unpaidOffer} />;
}

export default FestivalPassContent;
