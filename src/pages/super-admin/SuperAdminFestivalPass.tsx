import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { PassAdminDialogState } from '@@types/festivalPassAdmin';
import NewCommonButton from '@components/common/button/NewCommonButton';
import AppContainer from '@components/common/container/AppContainer';
import PageHeader from '@components/common/page/PageHeader';
import SuperAdminPageContainer from '@components/super-admin/SuperAdminPageContainer';
import PassAdminMessage from '@components/super-admin/festival-pass/PassAdminMessage';
import PassAdminTabs from '@components/super-admin/festival-pass/PassAdminTabs';
import DepositTab from '@components/super-admin/festival-pass/deposit/DepositTab';
import PassAdminDialogSwitch from '@components/super-admin/festival-pass/dialog/PassAdminDialogSwitch';
import SeasonSection from '@components/super-admin/festival-pass/season/SeasonSection';
import usePassAdminOverview from '@hooks/super-admin/usePassAdminOverview';
import { colFlex } from '@styles/flexStyles';
import { getBusinessDate } from '@utils/dashboard';
import { PASS_ADMIN_TAB, resolvePassAdminTab } from '@utils/festivalPassAdmin';
import { formatDateToYmd } from '@utils/formatDate';

const TAB_PARAM = 'tab';

function SuperAdminFestivalPass() {
  const { overview, hasError, reloadKey, reload } = usePassAdminOverview();
  const [searchParams, setSearchParams] = useSearchParams();
  const [dialog, setDialog] = useState<PassAdminDialogState | null>(null);
  const tab = resolvePassAdminTab(searchParams.get(TAB_PARAM));

  const handleDone = () => {
    setDialog(null);
    reload();
  };

  const renderContent = () => {
    if (!overview && hasError) return <PassAdminMessage onRetry={reload}>축제 패스 판매 현황을 불러오지 못했어요.</PassAdminMessage>;
    if (!overview) return null;

    const { summary, deposits, seasons, loadedAt } = overview;
    return (
      <>
        <PassAdminTabs tab={tab} pendingCount={summary.pendingCount} onChange={(next) => setSearchParams({ [TAB_PARAM]: next })} />
        {tab === PASS_ADMIN_TAB.SEASON ? (
          <SeasonSection seasons={seasons} today={formatDateToYmd(getBusinessDate(loadedAt))} onHandled={reload} />
        ) : (
          <DepositTab
            summary={summary}
            deposits={deposits}
            now={loadedAt}
            isHistoryOnMobile={tab === PASS_ADMIN_TAB.HISTORY}
            reloadKey={reloadKey}
            onOpenDialog={setDialog}
            onHandled={reload}
          />
        )}
        {dialog && (
          <PassAdminDialogSwitch
            dialog={dialog}
            expiresOn={seasons.find(({ code }) => code === summary.season)?.endsOn ?? null}
            onClose={() => setDialog(null)}
            onDone={handleDone}
          />
        )}
      </>
    );
  };

  return (
    <AppContainer useFlex={colFlex({ align: 'center' })} useTitle={false}>
      <SuperAdminPageContainer>
        <PageHeader
          title="축제 패스 관리"
          description="통장에서 입금을 확인하고 축제 패스를 발급해요."
          actions={
            overview && (
              <NewCommonButton type="button" size="xs" color="blue_gray" onClick={() => setDialog({ type: 'issue-free' })}>
                무료로 발급
              </NewCommonButton>
            )
          }
        />
        {renderContent()}
      </SuperAdminPageContainer>
    </AppContainer>
  );
}

export default SuperAdminFestivalPass;
