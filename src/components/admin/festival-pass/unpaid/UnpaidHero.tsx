import styled from '@emotion/styled';
import { match } from 'ts-pattern';
import { HERO_FIRST_SCENE_MS, HERO_INFO_STEP_MS } from '@constants/festivalPass';
import useSceneRotation from '@hooks/common/useSceneRotation';
import { FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import type { FestivalPassOffer } from '@utils/festivalPass';
import PassBadge from '@components/admin/festival-pass/common/PassBadge';
import DailySalesTeaser from './DailySalesTeaser';
import HeroOffer from './HeroOffer';
import HeroSceneTabs from './HeroSceneTabs';
import HeroTitle from './HeroTitle';
import InfoTiles from './InfoTiles';
import RankTeaser from './RankTeaser';
import SoldOutTeaser from './SoldOutTeaser';
import { getHeroCopy, HeroStory, INFO_SCENE_COPY } from './heroStory';
import type { InfoTileStep } from './infoTileData';

const Container = styled.section`
  position: relative;
  width: 100%;
  height: 680px;
  box-sizing: border-box;
  padding: 64px 48px 66px;
  border-radius: 24px;
  background: ${FestivalPassColor.DARK};
  word-break: keep-all;
  ${colFlex({ justify: 'space-between' })}
`;

const Main = styled.div`
  position: relative;
  width: 420px;
  gap: 20px;
  ${colFlex({ align: 'start' })}
`;

const Description = styled.p`
  margin: 0 0 30px;
  color: ${FestivalPassColor.DARK_TEXT};
  font-size: 18px;
  line-height: 30px;
  white-space: pre-line;
`;

const Visual = styled.div`
  position: absolute;
  top: 48px;
  right: 48px;
  width: 548px;
  height: 468px;
  ${rowFlex({ justify: 'flex-end', align: 'center' })}
`;

interface UnpaidHeroProps {
  story: HeroStory;
  dayWord: string;
  infoSteps: InfoTileStep[];
  offer: FestivalPassOffer | null;
  isOwner: boolean;
  note?: string;
  onStart: () => void;
}

function UnpaidHero({ story, dayWord, infoSteps, offer, isOwner, note, onStart }: UnpaidHeroProps) {
  const infoSceneMs = infoSteps.length * HERO_INFO_STEP_MS;
  const { sceneIndex, isPaused, isMotionReduced, selectScene, pauseProps } = useSceneRotation([HERO_FIRST_SCENE_MS, infoSceneMs]);
  const storyCopy = getHeroCopy(story, dayWord);
  const copy = sceneIndex === 0 ? storyCopy : INFO_SCENE_COPY;

  const storyVisual = match(story)
    .with({ type: 'daily-sales' }, () => <DailySalesTeaser />)
    .with({ type: 'sold-out' }, ({ soldOutMenuCount }) => <SoldOutTeaser soldOutMenuCount={soldOutMenuCount} />)
    .with({ type: 'rank' }, ({ group, workspaceCount }) => (
      <RankTeaser
        title={`${group === 'SAME_DAY' ? `${dayWord} 영업한` : '역대'} 주점 ${workspaceCount}곳의 평균 테이블 매출`}
        workspaceCount={workspaceCount}
      />
    ))
    .exhaustive();

  return (
    <Container {...pauseProps}>
      <Main>
        <PassBadge>축제 패스</PassBadge>
        <HeroTitle lines={copy.titleLines} />
        <Description>{copy.descriptionLines.join('\n')}</Description>
        <HeroOffer offer={offer} isOwner={isOwner} note={note} onStart={onStart} />
      </Main>
      <Visual>{sceneIndex === 0 ? storyVisual : <InfoTiles steps={infoSteps} isPaused={isPaused || isMotionReduced} />}</Visual>
      <HeroSceneTabs
        tabs={[
          { label: storyCopy.tabLabel, durationMs: HERO_FIRST_SCENE_MS },
          { label: INFO_SCENE_COPY.tabLabel, durationMs: infoSceneMs },
        ]}
        activeIndex={sceneIndex}
        isPaused={isPaused}
        isStatic={isMotionReduced}
        onSelect={selectScene}
      />
    </Container>
  );
}

export default UnpaidHero;
