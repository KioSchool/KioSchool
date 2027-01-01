import { ReactNode } from 'react';
import styled from '@emotion/styled';
import type { FestivalPassFeature } from '@constants/analytics';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import TaskActions from './TaskActions';
import TaskHeader from './TaskHeader';

const Container = styled.section`
  padding: 22px 24px;
  gap: 16px;
  border: 1px solid ${FestivalPassColor.LINE};
  border-radius: 20px;
  background: ${Color.WHITE};
  color: ${FestivalPassColor.TEXT};
  word-break: keep-all;
  ${colFlex({ justify: 'space-between' })}
`;

const Tiles = styled.div`
  gap: 10px;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
`;

interface TaskCardProps {
  order: number;
  title: string;
  feature: FestivalPassFeature;
  actionLabel: string;
  children: ReactNode;
  onAction: () => void;
  onDismiss: () => void;
}

function TaskCard({ feature, order, title, actionLabel, children, onAction, onDismiss }: TaskCardProps) {
  return (
    <Container>
      <TaskHeader order={order} title={title} />
      <Tiles>{children}</Tiles>
      <TaskActions feature={feature} label={actionLabel} dismissLabel="그대로 둘게요" onAction={onAction} onDismiss={onDismiss} />
    </Container>
  );
}

export default TaskCard;
