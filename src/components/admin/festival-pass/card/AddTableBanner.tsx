import styled from '@emotion/styled';
import { useNavigate } from 'react-router-dom';
import { FESTIVAL_PASS_FEATURE } from '@constants/analytics';
import type { DailySalesComparison, TableUsage } from '@@types/festivalPass';
import { getAdminTableRealtimePath } from '@constants/routes';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { toPercent } from '@utils/festivalPass';
import PassBadge from '@components/admin/festival-pass/common/PassBadge';
import PassButton from '@components/admin/festival-pass/common/PassButton';

const MIN_FREED_COUNT = 3;

const Container = styled.section`
  padding: 28px 36px;
  border-radius: 20px;
  background: ${FestivalPassColor.DARK};
  color: ${Color.WHITE};
  word-break: keep-all;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const TextGroup = styled.div`
  gap: 12px;
  ${colFlex({ align: 'start' })}
`;

const Title = styled.h2`
  margin: 0;
  font-size: 26px;
  line-height: 1.45;
`;

const Accent = styled.span`
  color: ${Color.KIO_ORANGE};
`;

const Description = styled.p`
  margin: 0;
  color: ${FestivalPassColor.DARK_TEXT};
  font-size: 15px;
  line-height: 1.6;
  white-space: pre-line;
`;

interface AddTableBannerProps {
  workspaceId: number;
  full: TableUsage['full'];
  growth: DailySalesComparison['lastDayGrowth'] | null;
}

function AddTableBanner({ workspaceId, full, growth }: AddTableBannerProps) {
  const navigate = useNavigate();
  const { freedCount, refilledCount } = full;
  const hasRefillRecord = freedCount !== null && refilledCount !== null && freedCount >= MIN_FREED_COUNT;
  const growthLine = growth
    ? `테이블이 거의 찬 주점의 마지막 날 매출은 테이블을 더 놓은 곳이 ${toPercent(growth.moreTables)}%, 그대로 둔 곳이 ${toPercent(
        growth.sameTables,
      )}% 늘었어요.\n`
    : '';

  return (
    <Container>
      <TextGroup>
        <PassBadge>축제 패스</PassBadge>
        {hasRefillRecord ? (
          <Title>
            자리가 나면 {freedCount}번 중 {refilledCount}번은
            <br />
            <Accent>15분 안</Accent>에 새 손님이 앉았어요
          </Title>
        ) : (
          <Title>
            빈 테이블이 없던 시간이
            <br />
            <Accent>길었어요</Accent>
          </Title>
        )}
        <Description>{`${growthLine}오늘 테이블을 더 놓을 자리가 있나요?`}</Description>
      </TextGroup>
      <PassButton
        data-pass-feature={FESTIVAL_PASS_FEATURE.TABLE_COUNT}
        width={156}
        height={52}
        font={16}
        onClick={() => navigate(getAdminTableRealtimePath(workspaceId))}
      >
        테이블 추가하기
      </PassButton>
    </Container>
  );
}

export default AddTableBanner;
