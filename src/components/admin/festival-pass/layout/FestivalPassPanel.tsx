import { useState } from 'react';
import { useAtomValue } from 'jotai';
import { useSearchParams } from 'react-router-dom';
import type { Festival } from '@@types/festivalPass';
import type { Workspace } from '@@types/index';
import DepositStep from '@components/admin/festival-pass/checkout/DepositStep';
import ViewPlaceholder from '@components/admin/festival-pass/common/ViewPlaceholder';
import DepositStatusCard from '@components/admin/festival-pass/unpaid/DepositStatusCard';
import MissingPassNotice from '@components/admin/festival-pass/unpaid/MissingPassNotice';
import useDepositPolling from '@hooks/admin/useDepositPolling';
import useFestivalPassAccess from '@hooks/admin/useFestivalPassAccess';
import useFestivalPassCheckout from '@hooks/admin/useFestivalPassCheckout';
import useFestivalPassFetch from '@hooks/admin/useFestivalPassFetch';
import useFestivalPassRequest from '@hooks/admin/useFestivalPassRequest';
import { adminUserAtom } from '@jotai/admin/atoms';
import { getBusinessDate } from '@utils/dashboard';
import { getFestivalPassOffer, getToday, isFestivalAfterSeason, isWaitingDeposit, pickCurrentFestival } from '@utils/festivalPass';
import { FESTIVAL_PASS_TAB_PARAM, FestivalPassTab, resolveTab } from '@utils/festivalPassTab';
import { formatDateToYmd } from '@utils/formatDate';
import FestivalPassContent from './FestivalPassContent';
import FestivalPassHeader from './FestivalPassHeader';
import FeatureUseBoundary from './FeatureUseBoundary';
import StartedStrip from './StartedStrip';
import ViewStack from './ViewStack';
import WorkspaceReadyStrip from './WorkspaceReadyStrip';

interface FestivalPassPanelProps {
  workspace: Workspace;
}

function FestivalPassPanel({ workspace }: FestivalPassPanelProps) {
  const { id: workspaceId, name, tableCount } = workspace;
  const { festivalPass } = useAtomValue(adminUserAtom);
  const [searchParams, setSearchParams] = useSearchParams();
  const [isNameFormOpen, setIsNameFormOpen] = useState(false);
  const { checkoutLocation, openCheckout, closeCheckout } = useFestivalPassCheckout();
  const { refreshFestivalPass } = useFestivalPassRequest(workspaceId);
  const festivals = useFestivalPassFetch<{ festivals: Festival[] }>('/festivals', { workspaceId }, { refreshKey: festivalPass?.issuedAt });

  const today = getToday();
  const festival = festivals.data && pickCurrentFestival(festivals.data.festivals, festivalPass);
  const { access, isOwner } = useFestivalPassAccess(festivals.data ? festival : undefined);

  const request = (isOwner && isWaitingDeposit(festivalPass) && festivalPass?.request) || null;
  useDepositPolling(request && request.lastSubmittedAt, refreshFestivalPass);

  if (!festivals.data || access === 'loading' || access === 'error') {
    return <ViewPlaceholder hasError={festivals.hasError || access === 'error'} onRetry={festivals.refetch} />;
  }

  const expiresOn = festivalPass?.expiresOn ?? null;
  const tab = resolveTab(searchParams.get(FESTIVAL_PASS_TAB_PARAM), festival, today);
  const isUnlocked = access === 'unlocked';
  const offer = getFestivalPassOffer(festivalPass);
  const isStartedToday = isUnlocked && isOwner && !!festivalPass?.issuedAt && formatDateToYmd(getBusinessDate(new Date(festivalPass.issuedAt))) === today;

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
      isUnlocked={isUnlocked}
      unpaidOffer={{
        offer,
        expiresOn,
        isOwner,
        depositStatus: festivalPass && request && (
          <DepositStatusCard status={festivalPass.status} request={request} onOpenCheckout={openCheckout} onOpenNameForm={() => setIsNameFormOpen(true)} />
        ),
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
      {isStartedToday && <StartedStrip hasRecords={festival !== null && festival.days.some(({ orderCount }) => orderCount > 0)} />}
      {isUnlocked ? <FeatureUseBoundary workspaceId={workspaceId}>{content}</FeatureUseBoundary> : content}
      {isOwner && !isUnlocked && (
        <DepositStep
          workspaceId={workspaceId}
          offer={offer}
          request={request}
          checkoutLocation={checkoutLocation}
          isNameFormOpen={isNameFormOpen}
          onOpenCheckout={openCheckout}
          onCloseCheckout={closeCheckout}
          onCloseNameForm={() => setIsNameFormOpen(false)}
        />
      )}
    </ViewStack>
  );
}

export default FestivalPassPanel;
