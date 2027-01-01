import styled from '@emotion/styled';
import type { FestivalPassSummary } from '@@types/festivalPassAdmin';
import { Color } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import { mobileMediaQuery } from '@styles/globalStyles';
import { formatWaitingTime, getWaitingMinutes } from '@utils/festivalPassAdmin';
import { formatCurrency, formatNumber } from '@utils/formatNumber';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  ${mobileMediaQuery} {
    display: none;
  }
`;

const Card = styled.div`
  min-width: 0;
  padding: 18px 20px;
  gap: 4px;
  border: 1px solid ${Color.BORDER_GREY};
  border-radius: 14px;
  background: ${Color.WHITE};
  ${colFlex()}
`;

const Label = styled.span`
  color: ${Color.TEXT_DEFAULT};
  font-size: 14px;
`;

const Value = styled.strong`
  color: ${Color.TEXT_STRONG};
  font-size: 26px;
  line-height: 1.4;
`;

const Note = styled.span`
  min-height: 20px;
  color: ${Color.TEXT_SUBTLE};
  font-size: 14px;
  line-height: 1.4;
`;

function getWaitingNote(oldestRequestedAt: string | null, now: Date): string {
  if (!oldestRequestedAt) return '기다리는 주점이 없어요';
  const minutes = getWaitingMinutes(oldestRequestedAt, now);
  return minutes === 0 ? '방금 들어왔어요' : `가장 오래 기다린 주점은 ${formatWaitingTime(minutes)}예요`;
}

interface DepositSummaryProps {
  summary: FestivalPassSummary;
  now: Date;
}

function DepositSummary({ summary, now }: DepositSummaryProps) {
  const { pendingCount, oldestRequestedAt, issuedTodayCount, freeIssuedTodayCount, season, soldCount, revenue } = summary;

  const cards = [
    { label: '확인할 입금', value: `${formatNumber(pendingCount)}건`, note: getWaitingNote(oldestRequestedAt, now) },
    {
      label: '오늘 발급한 축제 패스',
      value: `${formatNumber(issuedTodayCount)}곳`,
      note: freeIssuedTodayCount > 0 ? `무료로 발급한 ${formatNumber(freeIssuedTodayCount)}곳 포함` : '',
    },
    {
      label: '이번 시즌에 산 주점',
      value: `${formatNumber(soldCount)}곳`,
      note: season ? formatCurrency(revenue) : '지금 파는 시즌이 없어요',
    },
  ];

  return (
    <Grid>
      {cards.map(({ label, value, note }) => (
        <Card key={label}>
          <Label>{label}</Label>
          <Value>{value}</Value>
          <Note>{note}</Note>
        </Card>
      ))}
    </Grid>
  );
}

export default DepositSummary;
