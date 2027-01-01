import styled from '@emotion/styled';
import type { PrepQuantities } from '@@types/festivalPass';
import { rowFlex } from '@styles/flexStyles';
import CardMessage from '@components/admin/festival-pass/common/CardMessage';
import SectionCard from '@components/admin/festival-pass/common/SectionCard';
import { getUnavailableLabel } from '@utils/festivalPass';
import PrepExpectedOrders from './PrepExpectedOrders';
import PrepHoursBar from './PrepHoursBar';
import PrepMenuTable from './PrepMenuTable';

const Row = styled.div`
  gap: 40px;
  ${rowFlex({ align: 'flex-start' })}
`;

export interface PrepHours {
  openAt: string;
  closeAt: string;
}

interface PrepCardProps {
  prep: PrepQuantities;
  tableCount: number;
  baseDayWord: string;
  isExample?: boolean;
  onHoursChange?: (hours: PrepHours) => void;
}

function PrepCard({ prep, tableCount, baseDayWord, isExample = false, onHoursChange }: PrepCardProps) {
  const hasMenus = prep.menus.length > 0;

  return (
    <SectionCard title="오늘 준비할 개수" description="오늘 영업시간에 맞춰 메뉴별 개수를 추천드려요" isLargeTitle isExample={isExample}>
      {prep.expectedOrders === null && <CardMessage>{getUnavailableLabel(prep.unavailableReason)}</CardMessage>}
      <PrepHoursBar prep={prep} baseDayWord={baseDayWord} onHoursChange={onHoursChange} />
      {prep.expectedOrders !== null && (
        <Row>
          <PrepExpectedOrders prep={prep} expectedOrders={prep.expectedOrders} tableCount={tableCount} baseDayWord={baseDayWord} />
          {hasMenus && <PrepMenuTable menus={prep.menus} baseDayWord={baseDayWord} />}
        </Row>
      )}
    </SectionCard>
  );
}

export default PrepCard;
