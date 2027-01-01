import styled from '@emotion/styled';
import type { PrepQuantities } from '@@types/festivalPass';
import { FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { formatNumber } from '@utils/formatNumber';

const TEN_WORKSPACES = 10;

const Container = styled.div`
  flex-shrink: 0;
  width: 372px;
  gap: 10px;
  ${colFlex()}
`;

const Title = styled.strong`
  font-size: 14px;
`;

const Expected = styled.div`
  height: 150px;
  margin-bottom: 6px;
  gap: 10px;
  border-radius: 12px;
  background: ${FestivalPassColor.TINT};
  color: ${FestivalPassColor.ACCENT_TEXT};
  font-size: 24px;
  line-height: 150px;
  ${rowFlex({ justify: 'center', align: 'baseline' })}
`;

const ExpectedNumber = styled.strong`
  font-size: 56px;
`;

const Row = styled.div`
  padding: 0 4px;
  color: ${FestivalPassColor.SUB_TEXT};
  font-size: 14px;
  line-height: 1.3;
  ${rowFlex({ justify: 'space-between' })}
`;

const RowValue = styled.strong<{ isChosen: boolean }>`
  color: ${({ isChosen }) => (isChosen ? FestivalPassColor.ACCENT_TEXT : FestivalPassColor.TEXT)};
  font-size: 15px;
`;

const Notice = styled.p`
  margin: 6px 0 0;
  color: ${FestivalPassColor.SUB_TEXT};
  font-size: 14px;
  line-height: 1.5;
  white-space: pre-line;
`;

function getNotice({ base, lastDayIncreaseShare }: PrepQuantities): string {
  if (!base) return '테이블 개수가 비슷한 주점이 하루에 받은 주문이에요.\n메뉴별 개수는 첫날 영업이 끝난 뒤부터 추천드려요.';
  if (lastDayIncreaseShare === null) return '비가 오거나 큰 공연이 있는 날은 주문이 예상과 다를 수 있어요.';

  const increasedCount = Math.round(lastDayIncreaseShare * TEN_WORKSPACES);
  return `마지막 날은 10곳 중 ${increasedCount}곳이 전날보다 주문이 많았어요.\n그래서 두 숫자 중 큰 쪽을 추천드려요.`;
}

interface PrepExpectedOrdersProps {
  prep: PrepQuantities;
  expectedOrders: number;
  tableCount: number;
  baseDayWord: string;
}

function PrepExpectedOrders({ prep, expectedOrders, tableCount, baseDayWord }: PrepExpectedOrdersProps) {
  const lastBusinessDayOrders = prep.estimates.lastBusinessDay?.orders ?? null;
  const similarTablesOrders = prep.estimates.similarTables?.orders ?? null;

  return (
    <Container>
      <Title>오늘 예상 주문</Title>
      <Expected>
        <ExpectedNumber>{formatNumber(expectedOrders)}</ExpectedNumber>건
      </Expected>
      {lastBusinessDayOrders !== null && (
        <Row>
          {baseDayWord} 기록 기준
          <RowValue isChosen={prep.expectedOrdersBasis === 'LAST_BUSINESS_DAY'}>{formatNumber(lastBusinessDayOrders)}건</RowValue>
        </Row>
      )}
      {similarTablesOrders !== null && (
        <Row>
          테이블 {tableCount}개 주점 기준
          <RowValue isChosen={prep.expectedOrdersBasis === 'SIMILAR_TABLES'}>{formatNumber(similarTablesOrders)}건</RowValue>
        </Row>
      )}
      <Notice>{getNotice(prep)}</Notice>
    </Container>
  );
}

export default PrepExpectedOrders;
