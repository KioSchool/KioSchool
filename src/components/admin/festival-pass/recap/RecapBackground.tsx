import styled from '@emotion/styled';
import usePreloadImages from '@hooks/common/usePreloadImages';
import NicknameCards from './NicknameCards';
import RecapSceneVideo from './RecapSceneVideo';
import { NICKNAME_CARDS_LAYOUT, NICKNAME_CARD_IMAGES } from './nicknameCardList';
import { RECAP_SCENES } from './recapScenes';
import type { RecapHeroVariant } from './recapScenes';

const Container = styled.div<{ image?: string }>`
  position: absolute;
  inset: 0;
  z-index: -1;
  background: ${({ image }) => (image ? `url(${image})` : 'none')} center / cover no-repeat;
`;

interface RecapBackgroundProps {
  variant: RecapHeroVariant;
  sceneIndex: number;
  isPaused: boolean;
  isMotionReduced: boolean;
}

function RecapBackground({ variant, sceneIndex, isPaused, isMotionReduced }: RecapBackgroundProps) {
  const { type, media } = RECAP_SCENES[sceneIndex];
  usePreloadImages(NICKNAME_CARD_IMAGES);

  return (
    <Container image={media?.[variant].image} aria-hidden>
      {!isMotionReduced &&
        RECAP_SCENES.map(
          (scene) => scene.media && <RecapSceneVideo key={scene.type} src={scene.media[variant].video} isActive={scene.type === type} isPaused={isPaused} />,
        )}
      {type === 'nickname' && <NicknameCards layout={NICKNAME_CARDS_LAYOUT[variant]} isPaused={isPaused} />}
    </Container>
  );
}

export default RecapBackground;
