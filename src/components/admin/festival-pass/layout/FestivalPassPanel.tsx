import { useAtomValue } from 'jotai';
import { useSearchParams } from 'react-router-dom';
import type { Festival } from '@@types/festivalPass';
import type { Workspace } from '@@types/index';
import ViewPlaceholder from '@components/admin/festival-pass/common/ViewPlaceholder';
import MissingPassNotice from '@components/admin/festival-pass/unpaid/MissingPassNotice';
import useFestivalPassAccess from '@hooks/admin/useFestivalPassAccess';
import useFestivalPassCheckout from '@hooks/admin/useFestivalPassCheckout';
import useFestivalPassFetch from '@hooks/admin/useFestivalPassFetch';
import { adminUserAtom } from '@jotai/admin/atoms';
import { getFestivalPassOffer, getToday, isFestivalAfterSeason, pickCurrentFestival } from '@utils/festivalPass';
import { FESTIVAL_PASS_TAB_PARAM, FestivalPassTab, resolveTab } from '@utils/festivalPassTab';
import FestivalPassContent from './FestivalPassContent';
import FestivalPassHeader from './FestivalPassHeader';
import ViewStack from './ViewStack';
import WorkspaceReadyStrip from './WorkspaceReadyStrip';

interface FestivalPassPanelProps {
  workspace: Workspace;
}

function FestivalPassPanel({ workspace }: FestivalPassPanelProps) {
  const { id: workspaceId, name, tableCount } = workspace;
  const { festivalPass } = useAtomValue(adminUserAtom);
  const [searchParams, setSearchParams] = useSearchParams();
  const { openCheckout } = useFestivalPassCheckout();
  const festivals = useFestivalPassFetch<{ festivals: Festival[] }>('/festivals', { workspaceId }, { refreshKey: festivalPass?.issuedAt });

  const today = getToday();
  const festival = festivals.data && pickCurrentFestival(festivals.data.festivals, festivalPass);
  const { access, isOwner } = useFestivalPassAccess(festivals.data ? festival : undefined);

  if (!festivals.data || access === 'loading' || access === 'error') {
    return <ViewPlaceholder hasError={festivals.hasError || access === 'error'} onRetry={festivals.refetch} />;
  }

  const expiresOn = festivalPass?.expiresOn ?? null;
  const tab = resolveTab(searchParams.get(FESTIVAL_PASS_TAB_PARAM), festival, today);

  const handleTabChange = (nextTab: FestivalPassTab) =>
    setSearchParams((prev) => {
      prev.set(FESTIVAL_PASS_TAB_PARAM, nextTab);
      return prev;
    });

  const content = (
    <FestivalPassContent
      workspace={workspace}
      festival={festival}
      today={today}
      tab={tab}
      unpaidOffer={{
        offer: getFestivalPassOffer(festivalPass),
        expiresOn,
        isOwner,
        depositStatus: null,
        missingPassNotice: festival && expiresOn && isFestivalAfterSeason(festival, expiresOn) && (
          <MissingPassNotice workspaceId={workspaceId} festival={festival} expiresOn={expiresOn} today={today} onDatesSaved={festivals.refetch} />
        ),
        onStart: openCheckout,
      }}
    />
  );

  return (
    <ViewStack>
      <FestivalPassHeader workspaceName={name} festival={festival} today={today} tab={tab} onTabChange={handleTabChange} />
      <WorkspaceReadyStrip workspaceId={workspaceId} tableCount={tableCount} hasFestival={festival !== null} today={today} onDatesSaved={festivals.refetch} />
      {content}
    </ViewStack>
  );
}

export default FestivalPassPanel;
