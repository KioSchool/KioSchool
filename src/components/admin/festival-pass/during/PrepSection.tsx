import { useState } from 'react';
import type { PrepQuantities } from '@@types/festivalPass';
import PrepCard, { PrepHours } from '@components/admin/festival-pass/card/PrepCard';
import CardPlaceholder from '@components/admin/festival-pass/common/CardPlaceholder';
import useFestivalPassFetch from '@hooks/admin/useFestivalPassFetch';
import { getDayWord } from '@utils/festivalPass';
import { formatShortDay } from '@utils/festivalPassTime';

interface PrepSectionProps {
  workspaceId: number;
  tableCount: number;
  date: string;
}

function PrepSection({ workspaceId, tableCount, date }: PrepSectionProps) {
  const [hours, setHours] = useState<Partial<PrepHours>>({});
  const { data, hasError, refetch } = useFestivalPassFetch<PrepQuantities>('/prep-quantities', { workspaceId, date, ...hours }, { keepsPreviousData: true });

  if (!data) return <CardPlaceholder title="오늘 준비할 개수" hasError={hasError} onRetry={refetch} />;

  const baseDayWord = data.base ? getDayWord(data.base.date, date, formatShortDay(data.base.date)) : '어제';
  const shownPrep = { ...data, ...hours };

  return <PrepCard prep={shownPrep} tableCount={tableCount} baseDayWord={baseDayWord} onHoursChange={setHours} />;
}

export default PrepSection;
