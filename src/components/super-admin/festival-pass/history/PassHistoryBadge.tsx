import styled from '@emotion/styled';
import type { PassHistoryStatus } from '@@types/festivalPassAdmin';
import { PASS_HISTORY_STATUS_LABEL, PASS_HISTORY_STATUS_PALETTE } from '@utils/festivalPassAdmin';

const Badge = styled.span<{ status: PassHistoryStatus }>`
  padding: 4px 10px;
  border-radius: 13px;
  background: ${({ status }) => PASS_HISTORY_STATUS_PALETTE[status].background};
  color: ${({ status }) => PASS_HISTORY_STATUS_PALETTE[status].text};
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
`;

interface PassHistoryBadgeProps {
  status: PassHistoryStatus;
}

function PassHistoryBadge({ status }: PassHistoryBadgeProps) {
  return <Badge status={status}>{PASS_HISTORY_STATUS_LABEL[status]}</Badge>;
}

export default PassHistoryBadge;
