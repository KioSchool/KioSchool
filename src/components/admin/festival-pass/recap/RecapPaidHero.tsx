import styled from '@emotion/styled';
import { FESTIVAL_PASS_FEATURE } from '@constants/analytics';
import PassButton from '@components/admin/festival-pass/common/PassButton';
import { RECAP_SCENE_MS } from '@constants/festivalPass';
import usePreloadImages from '@hooks/common/usePreloadImages';
import useSceneRotation from '@hooks/common/useSceneRotation';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import NicknameCards from './NicknameCards';
import RecapTitle from './RecapTitle';
import SceneDots from './SceneDots';
import { NICKNAME_CARD_IMAGES, PAID_CARDS_LAYOUT } from './nicknameCardList';
import { RECAP_SCENES } from './recapScenes';

const TITLE_SIZE = 48;

const Container = styled.section<{ image?: string }>`
  position: relative;
  isolation: isolate;
  width: 100%;
  height: 380px;
  box-sizing: border-box;
  padding: 0 52px;
  gap: 24px;
  overflow: hidden;
  border-radius: 24px;
  background: ${FestivalPassColor.DARK} ${({ image }) => (image ? `url(${image})` : 'none')} center / cover no-repeat;
  word-break: keep-all;
  ${colFlex({ justify: 'center', align: 'start' })}
`;

const Description = styled.p<{ isOnLight: boolean }>`
  margin: 0;
  color: ${({ isOnLight }) => (isOnLight ? FestivalPassColor.DARK : Color.WHITE)};
  font-size: 18px;
  font-weight: 700;
`;

interface RecapPaidHeroProps {
  dayCount: number;
  onOpen: () => void;
}

function RecapPaidHero({ dayCount, onOpen }: RecapPaidHeroProps) {
  const { sceneIndex, isPaused, selectScene, pauseProps } = useSceneRotation(RECAP_SCENES.map(() => RECAP_SCENE_MS));
  const { type, tone, paidImage, getPaidDescription, paidButtonLabel } = RECAP_SCENES[sceneIndex];
  usePreloadImages(NICKNAME_CARD_IMAGES);
  const periodLabel = dayCount === 1 ? '하루' : `${dayCount}일`;

  return (
    <Container image={paidImage} {...pauseProps}>
      {type === 'nickname' && <NicknameCards layout={PAID_CARDS_LAYOUT} isPaused={isPaused} />}
      <RecapTitle type={type} size={TITLE_SIZE} />
      <Description isOnLight={tone === 'yellow'}>{getPaidDescription(periodLabel)}</Description>
      <PassButton
        data-pass-feature={FESTIVAL_PASS_FEATURE.RECAP}
        width={200}
        height={52}
        font={16}
        variant={tone === 'dark' ? 'primary' : 'dark'}
        onClick={onOpen}
      >
        {paidButtonLabel}
      </PassButton>
      <SceneDots count={RECAP_SCENES.length} activeIndex={sceneIndex} onSelect={selectScene} />
    </Container>
  );
}

export default RecapPaidHero;
