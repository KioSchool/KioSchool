import { useState } from 'react';
import styled from '@emotion/styled';
import type { FestivalPassSeason } from '@@types/festivalPassAdmin';
import NewCommonButton from '@components/common/button/NewCommonButton';
import PassAdminMessage from '@components/super-admin/festival-pass/PassAdminMessage';
import PassAdminSectionHeader from '@components/super-admin/festival-pass/PassAdminSectionHeader';
import { colFlex } from '@styles/flexStyles';
import SeasonDialog from './SeasonDialog';
import SeasonTable from './SeasonTable';

const Container = styled.section`
  gap: 12px;
  ${colFlex()}
`;

interface SeasonSectionProps {
  seasons: FestivalPassSeason[];
  today: string;
  onHandled: () => void;
}

function SeasonSection({ seasons, today, onHandled }: SeasonSectionProps) {
  // 새로 등록할 때는 season이 null이다
  const [dialog, setDialog] = useState<{ season: FestivalPassSeason | null } | null>(null);

  const handleDone = () => {
    setDialog(null);
    onHandled();
  };

  return (
    <Container>
      <PassAdminSectionHeader title="등록한 시즌">
        <NewCommonButton type="button" size="xs" onClick={() => setDialog({ season: null })}>
          시즌 등록
        </NewCommonButton>
      </PassAdminSectionHeader>
      {seasons.length === 0 ? (
        <PassAdminMessage>등록한 시즌이 없어요. 시즌을 등록해야 축제 패스를 팔 수 있어요.</PassAdminMessage>
      ) : (
        <SeasonTable seasons={seasons} today={today} onEdit={(season) => setDialog({ season })} />
      )}
      {dialog && <SeasonDialog season={dialog.season} seasons={seasons} today={today} onClose={() => setDialog(null)} onDone={handleDone} />}
    </Container>
  );
}

export default SeasonSection;
