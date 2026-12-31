import HeroOffer from './HeroOffer';
import UnpaidHero from './UnpaidHero';
import WaitingHero from './WaitingHero';
import { getHeroCopy, HeroStory } from './heroStory';
import type { InfoTileStep } from './infoTileData';
import type { UnpaidOffer } from './unpaidOffer';

interface UnpaidHeroSwitchProps {
  story: HeroStory;
  dayWord: string;
  infoSteps: InfoTileStep[];
  unpaidOffer: UnpaidOffer;
  note?: string;
}

function UnpaidHeroSwitch({ story, dayWord, infoSteps, unpaidOffer, note }: UnpaidHeroSwitchProps) {
  const { offer, isOwner, depositStatus, missingPassNotice, onStart } = unpaidOffer;

  if (depositStatus) {
    const { titleLines, waitingDescription } = getHeroCopy(story, dayWord);
    return (
      <WaitingHero badge="축제 패스" titleLines={titleLines} description={waitingDescription}>
        {depositStatus}
      </WaitingHero>
    );
  }

  return (
    <UnpaidHero story={story} dayWord={dayWord} infoSteps={infoSteps}>
      {missingPassNotice || <HeroOffer offer={offer} isOwner={isOwner} note={note} onStart={onStart} />}
    </UnpaidHero>
  );
}

export default UnpaidHeroSwitch;
