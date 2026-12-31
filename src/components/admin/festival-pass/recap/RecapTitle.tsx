import styled from '@emotion/styled';
import { match } from 'ts-pattern';
import { Color, FestivalPassColor } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import RollingBox from './RollingBox';
import type { RecapSceneType } from './recapScenes';

// 칸이 모두 멈춘 뒤 2.5초부터 동영상 속 키오짱이 웃는다
const ROLLING_STOPS_MS = [1000, 1500, 2000];

const Title = styled.h2<{ isOnLight: boolean; size: number }>`
  margin: 0;
  color: ${({ isOnLight }) => (isOnLight ? FestivalPassColor.DARK : Color.WHITE)};
  font-size: ${({ size }) => size}px;
  font-weight: 800;
  line-height: 1.25;
`;

const Nickname = styled.span`
  color: #ffd426;
`;

const TeamTitle = styled.h2<{ size: number }>`
  margin: 0 0 12px;
  color: ${Color.WHITE};
  font-size: ${({ size }) => size * 0.6}px;
  font-weight: 800;
  line-height: 1.25;
`;

const TeamRow = styled.span<{ size: number }>`
  margin-top: 12px;
  gap: 8px;
  font-size: ${({ size }) => size * 1.4}px;
  line-height: 1;
  ${rowFlex({ align: 'flex-end' })}
`;

interface RecapTitleProps {
  type: RecapSceneType;
  size: number;
}

function RecapTitle({ type, size }: RecapTitleProps) {
  return match(type)
    .with('menu', () => (
      <Title isOnLight size={size}>
        가장 많이 팔린
        <br />
        메뉴는 뭘까요?
      </Title>
    ))
    .with('nickname', () => (
      <Title isOnLight={false} size={size}>
        우리 주점의
        <br />
        <Nickname>별명</Nickname>은 뭘까요?
      </Title>
    ))
    .with('team', () => (
      <TeamTitle size={size}>
        우리 주점에 온 손님
        <TeamRow size={size}>
          {ROLLING_STOPS_MS.map((stopMs, order) => (
            <RollingBox key={stopMs} size={size} order={order} stopMs={stopMs} />
          ))}
          팀
        </TeamRow>
      </TeamTitle>
    ))
    .exhaustive();
}

export default RecapTitle;
