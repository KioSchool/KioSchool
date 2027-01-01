import styled from '@emotion/styled';
import { Color, FestivalPassColor } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

const HIDDEN_ROWS = ['품절된 시각', '품절 뒤에 들어온 주문', '부족했던 개수', '오늘 준비할 개수'];

const Card = styled.dl`
  width: 480px;
  box-sizing: border-box;
  margin: 0;
  padding: 16px 32px;
  border-radius: 20px;
  background: ${FestivalPassColor.DARK_SURFACE};
  color: ${Color.WHITE};
`;

const Row = styled.div`
  height: 79px;
  font-size: 18px;
  ${rowFlex({ justify: 'space-between', align: 'center' })}

  & + & {
    border-top: 1px solid ${FestivalPassColor.DARK_LINE};
  }
`;

const Label = styled.dt``;

const Value = styled.dd`
  margin: 0;
  font-size: 20px;
  font-weight: 700;
`;

const Question = styled(Value)`
  width: 82px;
  height: 39px;
  box-sizing: border-box;
  border: 1.5px dashed ${Color.KIO_ORANGE};
  border-radius: 10px;
  color: ${Color.KIO_ORANGE};
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

interface SoldOutTeaserProps {
  soldOutMenuCount: number;
}

function SoldOutTeaser({ soldOutMenuCount }: SoldOutTeaserProps) {
  return (
    <Card>
      <Row>
        <Label>품절된 메뉴</Label>
        <Value>{soldOutMenuCount}개</Value>
      </Row>
      {HIDDEN_ROWS.map((label) => (
        <Row key={label}>
          <Label>{label}</Label>
          <Question aria-label="축제 패스를 시작하면 볼 수 있어요">?</Question>
        </Row>
      ))}
    </Card>
  );
}

export default SoldOutTeaser;
