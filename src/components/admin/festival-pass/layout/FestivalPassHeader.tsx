import styled from '@emotion/styled';
import type { Festival } from '@@types/festivalPass';
import { FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { getFestivalStatusLabel } from '@utils/festivalPass';
import { FestivalPassTab, getFestivalPassTabs } from '@utils/festivalPassTab';
import SegmentTabs from '@components/admin/festival-pass/common/SegmentTabs';

const Container = styled.header`
  width: 100%;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const TitleGroup = styled.div`
  gap: 4px;
  ${colFlex()}
`;

const Title = styled.h1`
  margin: 0;
  color: ${FestivalPassColor.TEXT};
  font-size: 26px;
  font-weight: 700;
  line-height: 1.4;
`;

const SubTitle = styled.p`
  margin: 0;
  color: ${FestivalPassColor.CAPTION};
  font-size: 14px;
  line-height: 1.4;
`;

interface FestivalPassHeaderProps {
  workspaceName: string;
  festival: Festival | null;
  today: string;
  tab: FestivalPassTab;
  onTabChange: (tab: FestivalPassTab) => void;
}

function FestivalPassHeader({ workspaceName, festival, today, tab, onTabChange }: FestivalPassHeaderProps) {
  const statusLabel = getFestivalStatusLabel(festival, today);

  return (
    <Container>
      <TitleGroup>
        <Title>축제 패스</Title>
        <SubTitle>{[workspaceName, statusLabel].filter(Boolean).join(' · ')}</SubTitle>
      </TitleGroup>
      <SegmentTabs tabs={getFestivalPassTabs(festival, today)} value={tab} onChange={onTabChange} ariaLabel="축제 날짜" />
    </Container>
  );
}

export default FestivalPassHeader;
