import styled from '@emotion/styled';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import PassBadge from '@components/admin/festival-pass/common/PassBadge';

const Container = styled.section`
  width: 100%;
  box-sizing: border-box;
  padding: 27px 26px 27px 28px;
  gap: 18px;
  border: 1.5px solid ${FestivalPassColor.FREE_LINE};
  border-radius: 20px;
  background: ${Color.WHITE};
  color: ${FestivalPassColor.TEXT};
  ${colFlex()}
`;

const Header = styled.header`
  padding: 14px 20px;
  gap: 14px;
  border-radius: 12px;
  background: ${FestivalPassColor.FREE_HEAD};
  ${rowFlex({ align: 'center' })}
`;

const Title = styled.h2`
  margin: 0;
  font-size: 20px;
  line-height: 1.5;
`;

const Stats = styled.dl`
  margin: 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
`;

const Stat = styled.div`
  gap: 2px;
  ${colFlex()}
`;

const Label = styled.dt`
  color: ${FestivalPassColor.CAPTION};
  font-size: 14px;
`;

const Value = styled.dd`
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.5;
`;

export interface FreeRecordStat {
  label: string;
  value: string;
}

interface FreeRecordProps {
  title: string;
  stats: FreeRecordStat[];
}

function FreeRecord({ title, stats }: FreeRecordProps) {
  return (
    <Container>
      <Header>
        <PassBadge tone="grey" isLarge>
          무료
        </PassBadge>
        <Title>{title}</Title>
      </Header>
      <Stats>
        {stats.map(({ label, value }) => (
          <Stat key={label}>
            <Label>{label}</Label>
            <Value>{value}</Value>
          </Stat>
        ))}
      </Stats>
    </Container>
  );
}

export default FreeRecord;
