import styled from '@emotion/styled';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

const BAR_HEIGHTS = [21, 116, 53, 158, 63, 53, 21];
const QUESTION_BAR_INDEX = 3;

const Card = styled.div`
  width: 500px;
  height: 392px;
  box-sizing: border-box;
  padding: 32px;
  border-radius: 24px;
  background: ${Color.WHITE};
  color: ${FestivalPassColor.TEXT};
  ${colFlex()}
`;

const Title = styled.strong`
  font-size: 18px;
  line-height: 1.4;
`;

const Chart = styled.div`
  flex: 1;
  gap: 16px;
  ${rowFlex({ align: 'flex-end' })}
`;

const Column = styled.div`
  position: relative;
  flex: 1;
  ${colFlex({ align: 'center' })}
`;

const Bar = styled.div<{ height: number; isQuestion: boolean }>`
  width: 100%;
  height: ${({ height }) => height}px;
  box-sizing: border-box;
  border: ${({ isQuestion }) => (isQuestion ? `1.5px dashed ${Color.KIO_ORANGE}` : 'none')};
  border-radius: 4px;
  background: ${({ isQuestion }) => (isQuestion ? FestivalPassColor.TINT : FestivalPassColor.BAR)};
`;

const Bubble = styled.span`
  margin-bottom: 26px;
  padding: 6px 20px;
  border-radius: 100px;
  background: ${Color.KIO_ORANGE};
  color: ${Color.WHITE};
  font-size: 16px;
  font-weight: 700;
  white-space: nowrap;
`;

const AxisRow = styled.div`
  margin-top: 14px;
  color: ${FestivalPassColor.CAPTION};
  font-size: 14px;
  ${rowFlex({ justify: 'space-between' })}
`;

const Edge = styled.span``;

function DailySalesTeaser() {
  return (
    <Card>
      <Title>테이블 개수가 비슷한 주점의 하루 매출</Title>
      <Chart aria-hidden="true">
        {BAR_HEIGHTS.map((height, index) => (
          <Column key={index}>
            {index === QUESTION_BAR_INDEX && <Bubble>보통 얼마일까요?</Bubble>}
            <Bar height={height} isQuestion={index === QUESTION_BAR_INDEX} />
          </Column>
        ))}
      </Chart>
      <AxisRow>
        <Edge>적게 판 주점</Edge>
        <Edge>많이 판 주점</Edge>
      </AxisRow>
    </Card>
  );
}

export default DailySalesTeaser;
