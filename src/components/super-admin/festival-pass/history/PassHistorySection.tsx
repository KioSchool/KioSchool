import { useEffect, useState } from 'react';
import styled from '@emotion/styled';
import { useSearchParams } from 'react-router-dom';
import type { PassAdminDialogState, PassHistory, PassHistoryStatus } from '@@types/festivalPassAdmin';
import Pagination from '@components/common/pagination/Pagination';
import SuperAdminFilterTabs from '@components/super-admin/SuperAdminFilterTabs';
import PassAdminMessage from '@components/super-admin/festival-pass/PassAdminMessage';
import PassAdminSectionHeader from '@components/super-admin/festival-pass/PassAdminSectionHeader';
import useSuperAdminFestivalPass from '@hooks/super-admin/useSuperAdminFestivalPass';
import { colFlex } from '@styles/flexStyles';
import { mobileMediaQuery } from '@styles/globalStyles';
import { notifyActionFailure } from '@utils/actionFailure';
import { PASS_HISTORY_STATUS_LABEL, PASS_HISTORY_STATUSES } from '@utils/festivalPassAdmin';
import PassHistoryCards from './PassHistoryCards';
import PassHistorySearch from './PassHistorySearch';
import PassHistoryTable from './PassHistoryTable';

const PAGE_SIZE = 20;
const ALL_STATUS = 'ALL';
const PARAM = { STATUS: 'status', KEYWORD: 'keyword', PAGE: 'page' } as const;

// 드물게 쓰는 상태라 기록이 있을 때만 고를 수 있게 한다
const RARE_STATUSES: PassHistoryStatus[] = ['REVOKED', 'CANCELLED'];

const Container = styled.section`
  gap: 12px;
  ${colFlex()}
`;

const DesktopOnly = styled.div`
  ${mobileMediaQuery} {
    display: none;
  }
`;

const MobileOnly = styled.div`
  display: none;

  ${mobileMediaQuery} {
    display: block;
  }
`;

interface PassHistorySectionProps {
  reloadKey: number;
  onOpenDialog: (dialog: PassAdminDialogState) => void;
  onHandled: () => void;
}

function PassHistorySection({ reloadKey, onOpenDialog, onHandled }: PassHistorySectionProps) {
  const { fetchHistory } = useSuperAdminFestivalPass();
  const [searchParams, setSearchParams] = useSearchParams();
  const [history, setHistory] = useState<PassHistory | null>(null);
  const [hasError, setHasError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  const status = PASS_HISTORY_STATUSES.find((value) => value === searchParams.get(PARAM.STATUS));
  const keyword = searchParams.get(PARAM.KEYWORD) ?? '';
  const page = Number(searchParams.get(PARAM.PAGE)) || 0;

  useEffect(() => {
    let isStale = false;
    fetchHistory({ status, keyword: keyword || undefined, page, size: PAGE_SIZE })
      .then((next) => {
        if (isStale) return;
        setHistory(next);
        setHasError(false);
      })
      .catch((error) => {
        if (isStale) return;
        setHasError(true);
        notifyActionFailure(error, '지난 기록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.');
      });
    return () => {
      isStale = true;
    };
  }, [fetchHistory, status, keyword, page, reloadKey, retryKey]);

  const updateParams = (next: Record<string, string>) =>
    setSearchParams(
      (prev) => {
        Object.entries(next).forEach(([key, value]) => (value ? prev.set(key, value) : prev.delete(key)));
        return prev;
      },
      { replace: true },
    );

  const handleStatusChange = (value: string) => updateParams({ [PARAM.STATUS]: value === ALL_STATUS ? '' : value, [PARAM.PAGE]: '' });

  const getTabs = ({ counts }: PassHistory) => [
    { label: `전체 ${Object.values(counts).reduce((sum, count) => sum + count, 0)}`, value: ALL_STATUS },
    ...PASS_HISTORY_STATUSES.filter((value) => counts[value] > 0 || value === status || !RARE_STATUSES.includes(value)).map((value) => ({
      label: `${PASS_HISTORY_STATUS_LABEL[value]} ${counts[value]}`,
      value,
    })),
  ];

  const renderHistory = () => {
    if (hasError) return <PassAdminMessage onRetry={() => setRetryKey((prev) => prev + 1)}>지난 기록을 불러오지 못했어요.</PassAdminMessage>;
    if (!history) return null;

    const { content, totalPages } = history.rows;
    const listProps = { rows: content, onOpenDialog, onHandled };
    return (
      <>
        <SuperAdminFilterTabs tabs={getTabs(history)} value={status ?? ALL_STATUS} onChange={handleStatusChange} />
        {content.length === 0 ? (
          <PassAdminMessage>{keyword || status ? '찾는 기록이 없어요.' : '아직 처리한 기록이 없어요.'}</PassAdminMessage>
        ) : (
          <>
            <DesktopOnly>
              <PassHistoryTable {...listProps} />
            </DesktopOnly>
            <MobileOnly>
              <PassHistoryCards {...listProps} />
            </MobileOnly>
          </>
        )}
        <Pagination totalPageCount={totalPages} paginateFunction={(next) => updateParams({ [PARAM.PAGE]: String(next) })} />
      </>
    );
  };

  return (
    <Container>
      <PassAdminSectionHeader title="지난 기록">
        <PassHistorySearch keyword={keyword} onSearch={(next) => updateParams({ [PARAM.KEYWORD]: next, [PARAM.PAGE]: '' })} />
      </PassAdminSectionHeader>
      {renderHistory()}
    </Container>
  );
}

export default PassHistorySection;
