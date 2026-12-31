import { useState } from 'react';
import styled from '@emotion/styled';
import { RiShareForwardLine } from '@remixicon/react';
import type { SharedRecap } from '@@types/festivalPass';
import NewCommonButton from '@components/common/button/NewCommonButton';
import useFileShare from '@hooks/user/useFileShare';
import { FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import type { DownloadTarget } from '@utils/downloadFile';
import { getRecapTitle } from '@utils/festivalPass';
import { getNicknameCardDownload, getPosterDownload, getVideoDownload } from '@utils/recap';
import SharedPosterSlider from './SharedPosterSlider';
import SharedRecapTabs, { SharedRecapTab } from './SharedRecapTabs';
import SharedRecapVideo from './SharedRecapVideo';

const Container = styled.main`
  width: 100%;
  max-width: 480px;
  height: 100dvh;
  min-height: 560px;
  box-sizing: border-box;
  padding: 24px 24px calc(24px + env(safe-area-inset-bottom));
  gap: 20px;
  ${colFlex()}
`;

const Header = styled.header`
  flex-shrink: 0;
  margin-bottom: -5px;
`;

const Name = styled.h1`
  margin: 0;
  font-size: 22px;
  line-height: 1.4;
`;

const Period = styled.p`
  margin: 1px 0 0;
  color: ${FestivalPassColor.DARK_CAPTION};
  font-size: 15px;
  line-height: 1.4;
`;

const Media = styled.div`
  flex: 0 1 514px;
  min-height: 0;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const NicknameCardImage = styled.img`
  max-width: 100%;
  max-height: 100%;
`;

const ShareButton = styled(NewCommonButton)`
  flex-shrink: 0;
  width: 100%;
  height: 56px;
  margin-top: auto;
  font-size: 17px;
`;

interface SharedRecapContentProps {
  recap: SharedRecap;
}

function getShareTarget({ displayName, video, posters, nicknameCardUrl }: SharedRecap, tab: SharedRecapTab, posterIndex: number): DownloadTarget {
  if (tab === 'poster') return getPosterDownload(displayName, posters[posterIndex].kind, posters[posterIndex].url);
  if (tab === 'nicknameCard' && nicknameCardUrl) return getNicknameCardDownload(displayName, nicknameCardUrl);
  return getVideoDownload(displayName, video.url);
}

function SharedRecapContent({ recap }: SharedRecapContentProps) {
  const { displayName, startDate, video, posters, nicknameCardUrl } = recap;
  const [tab, setTab] = useState<SharedRecapTab>('video');
  const [posterIndex, setPosterIndex] = useState(0);
  const { isSharing, shareFile } = useFileShare(getShareTarget(recap, tab, posterIndex));

  const handleTabChange = (nextTab: SharedRecapTab) => {
    setTab(nextTab);
    setPosterIndex(0);
  };

  const tabs: { value: SharedRecapTab; label: string }[] = [
    { value: 'video', label: '동영상' },
    ...(posters.length > 0 ? [{ value: 'poster' as const, label: `포스터 ${posters.length}장` }] : []),
    ...(nicknameCardUrl ? [{ value: 'nicknameCard' as const, label: '별명 카드' }] : []),
  ];

  return (
    <Container>
      <Header>
        <Name>{displayName}</Name>
        <Period>{getRecapTitle(startDate)}</Period>
      </Header>
      {tabs.length > 1 && <SharedRecapTabs tabs={tabs} value={tab} onChange={handleTabChange} />}
      <Media>
        {tab === 'video' && <SharedRecapVideo url={video.url} />}
        {tab === 'poster' && <SharedPosterSlider posters={posters} index={posterIndex} onChange={setPosterIndex} />}
        {tab === 'nicknameCard' && nicknameCardUrl && <NicknameCardImage src={nicknameCardUrl} alt="별명 카드" />}
      </Media>
      <ShareButton icon={<RiShareForwardLine size={18} />} gap={8} isLoading={isSharing} onClick={shareFile}>
        저장하거나 공유하기
      </ShareButton>
    </Container>
  );
}

export default SharedRecapContent;
