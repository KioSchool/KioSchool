import styled from '@emotion/styled';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import type { ComparedDailySales } from '@utils/dailySales';
import { toManwon } from '@utils/formatNumber';

const MAX_BAR_HEIGHT = 90;

const Container = styled.div`
  gap: 12px;
  ${rowFlex({ align: 'flex-end' })}
`;

const Column = styled.div<{ isOurs: boolean }>`
  width: 48px;
  gap: 6px;
  color: ${({ isOurs }) => (isOurs ? FestivalPassColor.TEXT : FestivalPassColor.CAPTION)};
  font-size: 13px;
  font-weight: ${({ isOurs }) => (isOurs ? 700 : 400)};
  white-space: nowrap;
  ${colFlex({ align: 'center' })}
`;

const Value = styled.span<{ isOurs: boolean }>`
  color: ${({ isOurs }) => (isOurs ? FestivalPassColor.ACCENT_TEXT : FestivalPassColor.CAPTION)};
`;

const Bar = styled.div<{ height: number; isOurs: boolean }>`
  width: 100%;
  height: ${({ height }) => height}px;
  border-radius: 6px 6px 0 0;
  background: ${({ isOurs }) => (isOurs ? Color.KIO_ORANGE : '#ffd9bd')};
`;

interface DailySalesBarsProps {
  rows: ComparedDailySales[];
  tableCount: number;
}

function DailySalesBars({ rows, tableCount }: DailySalesBarsProps) {
  const maxRevenue = Math.max(...rows.map(({ revenue }) => revenue.median));

  return (
    <Container>
      {rows.map(({ tableCount: count, revenue }) => {
        const isOurs = count === tableCount;
        return (
          <Column key={count} isOurs={isOurs}>
            <Value isOurs={isOurs}>{toManwon(revenue.median)}만</Value>
            <Bar height={(revenue.median / maxRevenue) * MAX_BAR_HEIGHT} isOurs={isOurs} />
            {count}개
          </Column>
        );
      })}
    </Container>
  );
}

export default DailySalesBars;
