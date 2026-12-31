import styled from '@emotion/styled';
import { RiArrowLeftSLine, RiArrowRightSLine, RiPauseFill, RiPlayFill, RiVolumeMuteFill, RiVolumeUpFill } from '@remixicon/react';
import type { RecapVideo } from '@@types/festivalPass';
import RoundIconButton from '@components/common/button/RoundIconButton';
import useRecapPlayback from '@hooks/admin/useRecapPlayback';
import useEscapeKey from '@hooks/common/useEscapeKey';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import SceneProgressBar from './SceneProgressBar';
import ViewerHeader from './ViewerHeader';
import ViewerSpinner from './ViewerSpinner';
import { getSceneRange, RECAP_VIDEO_SCENES } from './recapVideoScenes';

const ARROW_BUTTON_SIZE = 56;
const CONTROL_BUTTON_SIZE = 48;

const Container = styled.div<{ background: string; isOnLight: boolean }>`
  min-height: 100%;
  box-sizing: border-box;
  background: ${({ background }) => background};
  color: ${({ isOnLight }) => (isOnLight ? '#1a1a1a' : Color.WHITE)};
  ${colFlex()}
`;

const SkipButton = styled.button`
  width: 166px;
  height: 44px;
  padding: 0;
  border: 1px solid currentColor;
  border-radius: 99px;
  background: none;
  color: inherit;
  font-family: inherit;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }
`;

const Stage = styled.div`
  margin-top: -24px;
  padding-bottom: 24px;
  gap: 32px;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const Screen = styled.div`
  position: relative;
  height: clamp(360px, calc(100vh - 120px), 780px);
  aspect-ratio: 9 / 16;
`;

const Frame = styled.div`
  height: 100%;
  overflow: hidden;
  border-radius: 20px;
  background: ${FestivalPassColor.DARK};
  color: ${Color.WHITE};
  box-shadow: 0 12px 20px rgba(0, 0, 0, 0.18);
`;

const Video = styled.video`
  display: block;
  width: 100%;
  height: 100%;
`;

const ProgressBars = styled.div`
  position: absolute;
  top: 14px;
  left: 16px;
  right: 16px;
  gap: 5px;
  ${rowFlex()}
`;

const Notice = styled.div`
  position: absolute;
  inset: 0;
  padding: 24px;
  color: ${Color.WHITE};
  font-size: 15px;
  text-align: center;
  pointer-events: none;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const Controls = styled.div`
  position: absolute;
  bottom: 0;
  left: calc(100% + 32px);
  gap: 12px;
  ${colFlex()}
`;

const KeyHint = styled.span`
  position: absolute;
  top: calc(100% + 14px);
  left: 0;
  right: 0;
  font-size: 14px;
  line-height: 1.4;
  text-align: center;
`;

interface RecapPlayerProps {
  displayName: string;
  video: RecapVideo;
  onFinish: () => void;
  onClose: () => void;
}

function RecapPlayer({ displayName, video, onFinish, onClose }: RecapPlayerProps) {
  const { videoProps, time, sceneIndex, isPaused, isMuted, isWaiting, hasError, togglePlay, toggleMuted, showPreviousScene, showNextScene } =
    useRecapPlayback(onFinish);
  useEscapeKey(onClose);
  const { background, isLight } = RECAP_VIDEO_SCENES[sceneIndex];

  return (
    <Container background={background} isOnLight={isLight}>
      <ViewerHeader leading={`${displayName} · 축제 RECAP`} isOnLight={isLight} onClose={onClose}>
        <SkipButton type="button" onClick={onFinish}>
          건너뛰고 저장하기
        </SkipButton>
      </ViewerHeader>
      <Stage>
        <RoundIconButton aria-label="이전 장면" size={ARROW_BUTTON_SIZE} isOnLight={isLight} onClick={showPreviousScene}>
          <RiArrowLeftSLine size={28} />
        </RoundIconButton>
        <Screen>
          <Frame>
            <Video {...videoProps} src={video.url} playsInline />
          </Frame>
          <ProgressBars aria-hidden>
            {RECAP_VIDEO_SCENES.map(({ startsAt }, index) => (
              <SceneProgressBar key={startsAt} time={time} range={getSceneRange(index, video.durationSeconds)} isOnLight={isLight} />
            ))}
          </ProgressBars>
          {hasError && <Notice role="alert">동영상을 불러오지 못했어요.</Notice>}
          {!hasError && isWaiting && (
            <Notice>
              <ViewerSpinner role="status" aria-label="동영상을 불러오는 중" />
            </Notice>
          )}
          <KeyHint>{isPaused ? '스페이스바를 누르면 이어서 봐요' : '스페이스바를 누르면 멈춰요'}</KeyHint>
          <Controls>
            <RoundIconButton aria-label={isMuted ? '소리 켜기' : '소리 끄기'} size={CONTROL_BUTTON_SIZE} isOnLight={isLight} onClick={toggleMuted}>
              {isMuted ? <RiVolumeMuteFill size={22} /> : <RiVolumeUpFill size={22} />}
            </RoundIconButton>
            <RoundIconButton aria-label={isPaused ? '이어서 보기' : '멈추기'} size={CONTROL_BUTTON_SIZE} isOnLight={isLight} onClick={togglePlay}>
              {isPaused ? <RiPlayFill size={22} /> : <RiPauseFill size={22} />}
            </RoundIconButton>
          </Controls>
        </Screen>
        <RoundIconButton aria-label="다음 장면" size={ARROW_BUTTON_SIZE} isOnLight={isLight} onClick={showNextScene}>
          <RiArrowRightSLine size={28} />
        </RoundIconButton>
      </Stage>
    </Container>
  );
}

export default RecapPlayer;
