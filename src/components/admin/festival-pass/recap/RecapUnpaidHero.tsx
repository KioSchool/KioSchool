import styled from '@emotion/styled';
import PassBadge from '@components/admin/festival-pass/common/PassBadge';
import HeroOffer from '@components/admin/festival-pass/unpaid/HeroOffer';
import { RECAP_SCENE_MS } from '@constants/festivalPass';
import usePreloadImages from '@hooks/common/usePreloadImages';
import useSceneRotation from '@hooks/common/useSceneRotation';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import type { FestivalPassOffer } from '@utils/festivalPass';
import NicknameCards from './NicknameCards';
import RecapTitle from './RecapTitle';
import SceneDots from './SceneDots';
import { NICKNAME_CARD_IMAGES, UNPAID_CARDS_LAYOUT } from './nicknameCardList';
import { RECAP_SCENES } from './recapScenes';

const TITLE_SIZE = 56;

const Container = styled.section<{ image?: string }>`
  position: relative;
  isolation: isolate;
  width: 100%;
  height: 600px;
  box-sizing: border-box;
  padding: 52px 48px 48px;
  overflow: hidden;
  border-radius: 24px;
  background: ${FestivalPassColor.DARK} ${({ image }) => (image ? `url(${image})` : 'none')} center / cover no-repeat;
  word-break: keep-all;
  ${colFlex({ justify: 'space-between', align: 'start' })}
`;

const TextGroup = styled.div`
  gap: 22px;
  ${colFlex({ align: 'start' })}
`;

const Description = styled.p<{ isOnLight: boolean }>`
  margin: 0;
  color: ${({ isOnLight }) => (isOnLight ? FestivalPassColor.DARK : Color.WHITE)};
  font-size: 20px;
  font-weight: 700;
`;

interface RecapUnpaidHeroProps {
  offer: FestivalPassOffer | null;
  isOwner: boolean;
  note?: string;
  onStart: () => void;
}

function RecapUnpaidHero({ offer, isOwner, note, onStart }: RecapUnpaidHeroProps) {
  const { sceneIndex, isPaused, selectScene, pauseProps } = useSceneRotation(RECAP_SCENES.map(() => RECAP_SCENE_MS));
  const { type, tone, image, unpaidDescription } = RECAP_SCENES[sceneIndex];
  usePreloadImages(NICKNAME_CARD_IMAGES);

  return (
    <Container image={image} {...pauseProps}>
      {type === 'nickname' && <NicknameCards layout={UNPAID_CARDS_LAYOUT} isPaused={isPaused} />}
      <TextGroup>
        <PassBadge tone="dark">축제 RECAP</PassBadge>
        <RecapTitle type={type} size={TITLE_SIZE} />
        <Description isOnLight={tone === 'yellow'}>{unpaidDescription}</Description>
      </TextGroup>
      <HeroOffer offer={offer} isOwner={isOwner} note={note} tone={tone} usesDarkButton={tone !== 'dark'} onStart={onStart} />
      <SceneDots count={RECAP_SCENES.length} activeIndex={sceneIndex} onSelect={selectScene} />
    </Container>
  );
}

export default RecapUnpaidHero;
