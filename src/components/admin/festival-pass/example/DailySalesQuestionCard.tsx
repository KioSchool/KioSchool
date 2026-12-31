import styled from '@emotion/styled';
import PassBadge from '@components/admin/festival-pass/common/PassBadge';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { getComparedTableCounts, TABLE_COUNT_GAP } from '@utils/dailySales';

const Container = styled.section`
  padding: 36px;
  border: 1px solid ${FestivalPassColor.LINE};
  border-radius: 20px;
  background: ${Color.WHITE};
  word-break: keep-all;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const TextGroup = styled.div`
  gap: 14px;
  ${colFlex()}
`;

const LabelRow = styled.div`
  gap: 10px;
  font-size: 15px;
  font-weight: 700;
  ${rowFlex({ align: 'center' })}
`;

const Title = styled.h2`
  margin: 0;
  font-size: 30px;
  line-height: 1.5;
`;

const Accent = styled.span`
  color: ${FestivalPassColor.ACCENT_TEXT};
`;

const Description = styled.p`
  margin: 0;
  color: ${FestivalPassColor.CAPTION};
  font-size: 16px;
`;

const Caption = styled.span`
  color: ${FestivalPassColor.CAPTION};
  font-size: 13px;
`;

const Panel = styled.div`
  width: 440px;
  box-sizing: border-box;
  padding: 24px;
  gap: 12px;
  border-radius: 14px;
  background: ${FestivalPassColor.SURFACE};
  ${colFlex()}
`;

const PanelTitle = styled.strong`
  font-size: 15px;
`;

const Row = styled.div<{ isOurs: boolean }>`
  color: ${({ isOurs }) => (isOurs ? FestivalPassColor.TEXT : FestivalPassColor.CAPTION)};
  font-size: 15px;
  font-weight: ${({ isOurs }) => (isOurs ? 700 : 400)};
  display: grid;
  grid-template-columns: 54px 1fr 60px 86px;
  align-items: center;
`;

const EmptyBar = styled.span`
  height: 12px;
  border: 1.5px dashed ${Color.KIO_ORANGE};
  border-radius: 100px;
  background: ${FestivalPassColor.TINT};
`;

const Unknown = styled.span<{ isBold?: boolean }>`
  color: ${FestivalPassColor.ACCENT_TEXT};
  font-weight: ${({ isBold }) => (isBold ? 700 : 400)};
  text-align: right;
`;

interface DailySalesQuestionCardProps {
  tableCount: number;
}

function DailySalesQuestionCard({ tableCount }: DailySalesQuestionCardProps) {
  return (
    <Container>
      <TextGroup>
        <LabelRow>
          테이블 개수와 하루 매출
          <PassBadge tone="tint">시작하면 보여요</PassBadge>
        </LabelRow>
        <Title>
          테이블이 {TABLE_COUNT_GAP}개 더 많은 주점은
          <br />
          하루에 <Accent>얼마를 더</Accent> 팔았을까요?
        </Title>
        <Description>테이블 개수별 하루 주문 수와 매출을 알려 드려요.</Description>
        <Caption>지난 축제 키오스쿨 주문 기록 기준</Caption>
      </TextGroup>
      <Panel>
        <PanelTitle>테이블 개수별 하루 매출</PanelTitle>
        {getComparedTableCounts(tableCount).map((count) => (
          <Row key={count} isOurs={count === tableCount}>
            {count}개
            <EmptyBar />
            <Unknown>?건</Unknown>
            <Unknown isBold>?만 원</Unknown>
          </Row>
        ))}
      </Panel>
    </Container>
  );
}

export default DailySalesQuestionCard;
