import styled from '@emotion/styled';
import { FestivalPassColor } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

const Container = styled.header`
  gap: 12px;
  ${rowFlex({ align: 'center' })}
`;

const Order = styled.span`
  flex-shrink: 0;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: ${FestivalPassColor.TINT};
  color: ${FestivalPassColor.ACCENT_TEXT};
  font-size: 18px;
  font-weight: 700;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const Title = styled.h2`
  margin: 0;
  font-size: 18px;
  line-height: 1.5;
`;

interface TaskHeaderProps {
  order: number | null;
  title: string;
}

function TaskHeader({ order, title }: TaskHeaderProps) {
  return (
    <Container>
      {order !== null && <Order>{order}</Order>}
      <Title>{title}</Title>
    </Container>
  );
}

export default TaskHeader;
