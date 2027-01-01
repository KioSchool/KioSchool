import styled from '@emotion/styled';
import type { PrepMenu } from '@@types/festivalPass';
import { FestivalPassColor } from '@resources/colors';
import { formatNumber } from '@utils/formatNumber';

const Container = styled.div`
  flex: 1;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  table-layout: fixed;

  th {
    padding: 0 12px 6px;
    color: ${FestivalPassColor.CAPTION};
    font-size: 13px;
    font-weight: 400;
    text-align: right;
  }

  th:first-of-type,
  td:first-of-type {
    width: 34%;
    text-align: left;
  }

  td {
    height: 42px;
    padding: 0 12px;
    font-size: 16px;
    text-align: right;
  }

  td:first-of-type {
    border-radius: 8px 0 0 8px;
    font-weight: 700;
  }

  td:last-of-type {
    border-radius: 0 8px 8px 0;
    font-size: 18px;
    font-weight: 700;
  }
`;

const MenuRow = styled.tr<{ isShort: boolean }>`
  background: ${({ isShort }) => (isShort ? FestivalPassColor.TINT : 'transparent')};

  td:last-of-type {
    color: ${({ isShort }) => (isShort ? FestivalPassColor.ACCENT_TEXT : FestivalPassColor.TEXT)};
  }
`;

const Shortage = styled.td<{ isShort: boolean }>`
  color: ${({ isShort }) => (isShort ? FestivalPassColor.ACCENT_TEXT : FestivalPassColor.CAPTION)};
  font-weight: ${({ isShort }) => (isShort ? 700 : 400)};
`;

const Notice = styled.p`
  margin: 18px 0 0;
  color: ${FestivalPassColor.CAPTION};
  font-size: 13px;
`;

function getShortageLabel(shortageQuantity: number | null): string {
  if (shortageQuantity === null) return '모름';
  return shortageQuantity > 0 ? `${formatNumber(shortageQuantity)}개` : '-';
}

const compareMenus = (a: PrepMenu, b: PrepMenu): number =>
  (b.shortageQuantity ?? 0) - (a.shortageQuantity ?? 0) || b.recommendedQuantity - a.recommendedQuantity;

interface PrepMenuTableProps {
  menus: PrepMenu[];
  baseDayWord: string;
}

function PrepMenuTable({ menus, baseDayWord }: PrepMenuTableProps) {
  const sortedMenus = [...menus].sort(compareMenus);

  return (
    <Container>
      <Table>
        <thead>
          <tr>
            <th>메뉴</th>
            <th>{baseDayWord} 판매</th>
            <th>부족했던 개수</th>
            <th>추천 개수</th>
          </tr>
        </thead>
        <tbody>
          {sortedMenus.map(({ productId, name, soldQuantity, shortageQuantity, recommendedQuantity }, index) => {
            const isShort = index === 0 && (shortageQuantity ?? 0) > 0;
            return (
              <MenuRow key={productId} isShort={isShort}>
                <td>{name}</td>
                <td>{formatNumber(soldQuantity)}개</td>
                <Shortage isShort={isShort}>{getShortageLabel(shortageQuantity)}</Shortage>
                <td>{formatNumber(recommendedQuantity)}개</td>
              </MenuRow>
            );
          })}
        </tbody>
      </Table>
      <Notice>{baseDayWord} 판 개수와 부족했던 개수를 더해 오늘 예상 주문 수에 맞춘 개수</Notice>
    </Container>
  );
}

export default PrepMenuTable;
