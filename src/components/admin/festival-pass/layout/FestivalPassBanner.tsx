import { useEffect } from 'react';
import styled from '@emotion/styled';
import { RiCloseLine } from '@remixicon/react';
import { useAtom, useAtomValue } from 'jotai';
import { useNavigate } from 'react-router-dom';
import type { BenchmarkAvailabilityGroup, SoldOutSummary } from '@@types/festivalPass';
import PassBadge from '@components/admin/festival-pass/common/PassBadge';
import PassButton from '@components/admin/festival-pass/common/PassButton';
import { getRecordedDayStory, HeroStory } from '@components/admin/festival-pass/unpaid/heroStory';
import { trackEvent } from '@utils/analytics';
import { FESTIVAL_PASS_LOCATION, GA_EVENT } from '@constants/analytics';
import { getAdminFestivalPassPathFrom } from '@constants/routes';
import useFestivalPassFetch from '@hooks/admin/useFestivalPassFetch';
import type { Workspace } from '@@types/index';
import { adminUserAtom } from '@jotai/admin/atoms';
import { festivalPassBannerClosedAtom } from '@jotai/admin/festivalPassAtoms';
import { FestivalPassColor } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import { getToday, isWorkspaceOwner } from '@utils/festivalPass';
import { addDaysToDate } from '@utils/festivalPassTime';

const Container = styled.aside`
  width: 100%;
  box-sizing: border-box;
  padding: 10px 16px 10px 20px;
  gap: 12px;
  border-radius: 12px;
  background: ${FestivalPassColor.TINT};
  color: ${FestivalPassColor.TEXT};
  font-size: 15px;
  word-break: keep-all;
  ${rowFlex({ align: 'center' })}
`;

const Message = styled.span`
  flex: 1;
`;

const CloseButton = styled.button`
  padding: 4px;
  border: none;
  background: none;
  color: ${FestivalPassColor.CAPTION};
  cursor: pointer;
  ${rowFlex({ align: 'center' })}
`;

function getMessage(story: HeroStory): string | null {
  if (story.type === 'sold-out') return `어제 메뉴 ${story.soldOutMenuCount}개가 품절됐어요. 매출을 ${story.missedLabel} 넘게 놓쳤어요.`;
  if (story.type === 'rank' && story.group === 'SAME_DAY') return `어제 영업한 주점 ${story.workspaceCount}곳 중 우리 순위를 볼 수 있어요.`;
  if (story.type === 'rank') return `역대 주점 ${story.workspaceCount}곳 중 우리 순위를 볼 수 있어요.`;
  return null;
}

interface FestivalPassBannerProps {
  workspace: Workspace;
}

/** 어제 영업한 주점에게 하루에 한 번만 알린다. 누르거나 닫으면 그날은 다시 보이지 않는다 */
function FestivalPassBanner({ workspace }: FestivalPassBannerProps) {
  const navigate = useNavigate();
  const user = useAtomValue(adminUserAtom);
  const [closedDates, setClosedDates] = useAtom(festivalPassBannerClosedAtom);
  const { id: workspaceId, tableCount } = workspace;
  const yesterday = addDaysToDate(getToday(), -1);
  const isTarget = isWorkspaceOwner(user, workspace) && user.festivalPass?.status === 'NONE' && closedDates[workspaceId] !== yesterday;

  const params = { workspaceId, date: yesterday };
  const summary = useFestivalPassFetch<SoldOutSummary>(isTarget ? '/sold-outs/summary' : null, params);
  const hasOrders = summary.data !== null && summary.data.unavailableReason !== 'NO_ORDERS';
  const availability = useFestivalPassFetch<{ groups: BenchmarkAvailabilityGroup[] }>(isTarget && hasOrders ? '/benchmarks/availability' : null, params);

  const message = isTarget && hasOrders && availability.data ? getMessage(getRecordedDayStory(summary.data, availability.data.groups, tableCount)) : null;
  const isShown = message !== null;

  useEffect(() => {
    if (isShown) trackEvent(GA_EVENT.FESTIVAL_PASS_ENTRY_VIEW, { workspace_id: workspaceId, location: FESTIVAL_PASS_LOCATION.STATISTICS_BANNER });
  }, [isShown, workspaceId]);

  if (!isShown) return null;

  const closeBanner = () => setClosedDates((prev) => ({ ...prev, [workspaceId]: yesterday }));

  const handleOpen = () => {
    closeBanner();
    navigate(getAdminFestivalPassPathFrom(workspaceId, FESTIVAL_PASS_LOCATION.STATISTICS_BANNER));
  };

  return (
    <Container aria-label="축제 패스 안내">
      <PassBadge>축제 패스</PassBadge>
      <Message>{message}</Message>
      <PassButton width={88} height={32} font={13} variant="outline" onClick={handleOpen}>
        보러 가기
      </PassButton>
      <CloseButton type="button" aria-label="닫기" onClick={closeBanner}>
        <RiCloseLine size={18} />
      </CloseButton>
    </Container>
  );
}

export default FestivalPassBanner;
