import styled from '@emotion/styled';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';

const Container = styled.section`
  min-height: 174px;
  box-sizing: border-box;
  padding: 26px 28px;
  gap: 4px;
  border: 1px solid ${FestivalPassColor.LINE};
  border-radius: 20px;
  background: ${Color.WHITE};
  color: ${FestivalPassColor.TEXT};
  word-break: keep-all;
  ${colFlex()}
`;

const Label = styled.span`
  font-size: 16px;
`;

const Value = styled.strong`
  color: ${FestivalPassColor.ACCENT_TEXT};
  font-size: 34px;
  line-height: 1.5;
`;

const Caption = styled.span`
  color: ${FestivalPassColor.CAPTION};
  font-size: 14px;
  line-height: 1.45;
  white-space: pre-line;
`;

export interface ResultStat {
  label: string;
  value: string;
  caption: string;
}

interface ResultStatCardProps {
  stat: ResultStat;
}

function ResultStatCard({ stat }: ResultStatCardProps) {
  return (
    <Container>
      <Label>{stat.label}</Label>
      <Value>{stat.value}</Value>
      <Caption>{stat.caption}</Caption>
    </Container>
  );
}

export default ResultStatCard;
