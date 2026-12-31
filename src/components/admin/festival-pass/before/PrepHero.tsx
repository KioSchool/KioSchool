import { ReactNode } from 'react';
import styled from '@emotion/styled';
import type { Festival } from '@@types/festivalPass';
import PassBadge from '@components/admin/festival-pass/common/PassBadge';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import type { ComparedDailySales } from '@utils/dailySales';
import { getDaysUntil } from '@utils/festivalPassTime';
import { formatManwon, toManwon } from '@utils/formatNumber';

const COUNT_WORDS = ['', '한', '두', '세'];

const Container = styled.section`
  width: 100%;
  box-sizing: border-box;
  padding: 24px 28px 24px 44px;
  gap: 32px;
  border-radius: 24px;
  background: ${FestivalPassColor.DARK};
  color: ${Color.WHITE};
  word-break: keep-all;
  ${rowFlex({ align: 'stretch' })}
`;

const Main = styled.div`
  flex-shrink: 0;
  width: 448px;
  gap: 12px;
  ${colFlex({ justify: 'center' })}
`;

const BadgeRow = styled.div`
  gap: 10px;
  color: ${FestivalPassColor.DARK_TEXT};
  font-size: 14px;
  ${rowFlex({ align: 'center' })}
`;

const Title = styled.h2`
  margin: 0;
  font-size: 34px;
  line-height: 46px;
  white-space: pre-line;
`;

const Accent = styled.span`
  color: ${Color.KIO_ORANGE};
`;

const SalesBox = styled.div`
  margin-top: 16px;
  padding: 18px 22px;
  gap: 4px;
  border-radius: 14px;
  background: ${FestivalPassColor.DARK_SURFACE};
  color: ${FestivalPassColor.DARK_TEXT};
  font-size: 14px;
  ${colFlex()}
`;

const Sales = styled.strong`
  color: ${Color.WHITE};
  font-size: 28px;
  line-height: 1.4;
`;

function getOpening(festival: Festival | null, today: string): string {
  if (!festival || festival.phase === 'ENDED') return '다음 축제를 위해';
  if (festival.phase === 'ONGOING') return '오늘 영업 전에';

  const daysLeft = getDaysUntil(festival.startDate, today);
  return daysLeft === 1 ? '축제까지 하루' : `축제까지 ${daysLeft}일`;
}

function getDoneTitle(festival: Festival | null, today: string): string {
  if (!festival || festival.phase === 'ENDED') return '다음 축제 준비를\n미리 마쳤어요';
  if (festival.phase === 'ONGOING') return '오늘 영업 준비가\n모두 끝났어요';
  return `${getOpening(festival, today)},\n준비가 끝났어요`;
}

interface PrepHeroProps {
  festival: Festival | null;
  today: string;
  taskCount: number;
  similarSales: ComparedDailySales | undefined;
  children: ReactNode;
}

function PrepHero({ festival, today, taskCount, similarSales, children }: PrepHeroProps) {
  return (
    <Container>
      <Main>
        <BadgeRow>
          <PassBadge>축제 패스</PassBadge>
          {taskCount > 0 && `할 일 ${taskCount}개 남음`}
        </BadgeRow>
        {taskCount > 0 ? (
          <Title>
            {getOpening(festival, today)},
            <br />
            <Accent>{COUNT_WORDS[taskCount]} 가지</Accent>만 확인해 주세요
          </Title>
        ) : (
          <Title>{getDoneTitle(festival, today)}</Title>
        )}
        {similarSales && (
          <SalesBox>
            테이블 개수가 비슷한 주점의 하루 매출
            <Sales>보통 {formatManwon(similarSales.revenue.median)}</Sales>
            주점 절반은 {toManwon(similarSales.revenue.p25)}만 ~ {formatManwon(similarSales.revenue.p75)}
          </SalesBox>
        )}
      </Main>
      {children}
    </Container>
  );
}

export default PrepHero;
