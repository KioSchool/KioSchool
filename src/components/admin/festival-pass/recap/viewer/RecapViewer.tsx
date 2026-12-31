import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import styled from '@emotion/styled';
import { useAtom } from 'jotai';
import type { ReadyRecap } from '@@types/festivalPass';
import type { RecapPosterActions } from '@hooks/admin/useRecap';
import { MODAL_ROOT_KEY } from '@hooks/useModal';
import { festivalPassSeenRecapsAtom } from '@jotai/admin/festivalPassAtoms';
import { FestivalPassColor } from '@resources/colors';
import PosterPicker from './PosterPicker';
import RecapPlayer from './RecapPlayer';
import RecapSaveView from './RecapSaveView';

const Container = styled.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  overflow: auto;
  background: ${FestivalPassColor.DARK};
  word-break: keep-all;
`;

type ViewerStep = 'play' | 'save' | 'posters';

interface RecapViewerProps extends RecapPosterActions {
  recap: ReadyRecap;
  onClose: () => void;
}

function RecapViewer({ recap, onClose, ...posterActions }: RecapViewerProps) {
  const { displayName, video, posters, shareToken } = recap;
  const [seenRecaps, setSeenRecaps] = useAtom(festivalPassSeenRecapsAtom);
  const [step, setStep] = useState<ViewerStep>(() => (seenRecaps.includes(shareToken) ? 'save' : 'play'));
  const [posterId, setPosterId] = useState<number | null>(null);
  const poster = posters.find(({ id }) => id === posterId) ?? posters[0];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const handleFinish = () => {
    setSeenRecaps((prev) => (prev.includes(shareToken) ? prev : [...prev, shareToken]));
    setStep('save');
  };

  return createPortal(
    <Container role="dialog" aria-modal="true" aria-label="축제 RECAP">
      {step === 'play' && <RecapPlayer displayName={displayName} video={video} onFinish={handleFinish} onClose={onClose} />}
      {step === 'save' && (
        <RecapSaveView recap={recap} poster={poster} onReplay={() => setStep('play')} onPickPoster={() => setStep('posters')} onClose={onClose} />
      )}
      {step === 'posters' && poster && (
        <PosterPicker recap={recap} poster={poster} onSelect={setPosterId} onBack={() => setStep('save')} onClose={onClose} {...posterActions} />
      )}
    </Container>,
    document.getElementById(MODAL_ROOT_KEY) as HTMLElement,
  );
}

export default RecapViewer;
