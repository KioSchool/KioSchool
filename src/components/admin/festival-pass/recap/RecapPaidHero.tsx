import styled from '@emotion/styled';
import { FESTIVAL_PASS_FEATURE } from '@constants/analytics';
import PassButton from '@components/admin/festival-pass/common/PassButton';
import { RECAP_SCENE_MS } from '@constants/festivalPass';
import useSceneRotation from '@hooks/common/useSceneRotation';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import RecapTitle from './RecapTitle';
import SceneDots from './SceneDots';
import { RECAP_SCENES } from './recapScenes';

const TITLE_SIZE = 48;

const Container = styled.section<{ image: string }>`
  position: relative;
  width: 100%;
  height: 380px;
  box-sizing: border-box;
  padding: 0 52px;
  gap: 24px;
  overflow: hidden;
  border-radius: 24px;
  background: url(${({ image }) => image}) center / cover no-repeat;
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
  const { sceneIndex, selectScene, pauseProps } = useSceneRotation(RECAP_SCENES.map(() => RECAP_SCENE_MS));
  const { type, tone, paidImage, getPaidDescription, paidButtonLabel } = RECAP_SCENES[sceneIndex];
  const periodLabel = dayCount === 1 ? '하루' : `${dayCount}일`;

  return (
    <Container image={paidImage} {...pauseProps}>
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
