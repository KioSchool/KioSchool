import styled from '@emotion/styled';
import { RiInformationLine } from '@remixicon/react';
import { useAtomValue } from 'jotai';
import useOnboardingProgress from '@hooks/admin/useOnboardingProgress';
import { adminTablesAtom, adminWorkspaceAtom } from '@jotai/admin/atoms';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import { isOnboardingActive } from '@utils/onboarding';
import { getTableStatus, TABLE_STATUS } from '@utils/tableStatus';

const ICON_SIZE_PX = 18;

// 실시간 주문 화면의 TableUsageSummary 경고 상태와 같은 모양이어야 한다
const Banner = styled.div`
  box-sizing: border-box;
  width: 95%;
  padding: 10px 14px;
  margin-bottom: 12px;
  border: 1px solid ${Color.KIO_ORANGE_ICON_BG};
  border-radius: 10px;
  background: ${Color.KIO_ORANGE_FAINT};
  gap: 8px;
  font-size: 13px;
  word-break: keep-all;
  color: ${Color.TEXT_SUBTLE};
  ${rowFlex({ justify: 'start', align: 'center' })}
`;

const WarningIcon = styled(RiInformationLine)`
  flex-shrink: 0;
  width: ${ICON_SIZE_PX}px;
  height: ${ICON_SIZE_PX}px;
  color: ${Color.KIO_ORANGE_DARK};
`;

const Strong = styled.strong`
  font-weight: 700;
  color: ${Color.TEXT_STRONG};
`;

function TableSessionGuideBanner() {
  const workspace = useAtomValue(adminWorkspaceAtom);
  const tables = useAtomValue(adminTablesAtom);
  const { progress } = useOnboardingProgress();
  const hasNoTableInUse = tables.length > 0 && tables.every((table) => getTableStatus(table) === TABLE_STATUS.EMPTY);

  if (isOnboardingActive(workspace, progress)) return null;
  if (!hasNoTableInUse) return null;

  return (
    <Banner role="status">
      <WarningIcon />
      <span>
        <Strong>사용 중인 테이블이 없습니다.</Strong> 테이블을 선택해 ‘사용 시작’을 눌러야 손님이 그 테이블에서 주문할 수 있습니다.
      </span>
    </Banner>
  );
}

export default TableSessionGuideBanner;
