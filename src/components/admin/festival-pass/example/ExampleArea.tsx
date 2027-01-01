import styled from '@emotion/styled';
import MenuPairCard from '@components/admin/festival-pass/card/MenuPairCard';
import MenuPriceCard from '@components/admin/festival-pass/card/MenuPriceCard';
import PopularMenuCard from '@components/admin/festival-pass/card/PopularMenuCard';
import PrepCard from '@components/admin/festival-pass/card/PrepCard';
import RankingCard from '@components/admin/festival-pass/card/RankingCard';
import ShortageListCard from '@components/admin/festival-pass/card/ShortageListCard';
import TableUsageCard from '@components/admin/festival-pass/card/TableUsageCard';
import PassBadge from '@components/admin/festival-pass/common/PassBadge';
import SplitRow from '@components/admin/festival-pass/layout/SplitRow';
import {
  EXAMPLE_MENU_PAIRS,
  EXAMPLE_MENU_PRICES,
  EXAMPLE_METRICS,
  EXAMPLE_POPULAR_MENUS,
  EXAMPLE_PREP,
  EXAMPLE_SOLD_OUT_ITEMS,
  EXAMPLE_STAY_DIFFERENCE,
  EXAMPLE_TABLE_COUNT,
  EXAMPLE_TABLE_USAGE,
} from '@constants/data/festivalPassExample';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import DailySalesQuestionCard from './DailySalesQuestionCard';
import ExampleSettlement from './ExampleSettlement';
import RecapExampleBanner from './RecapExampleBanner';

const EXAMPLE_DAY_WORD = '어제';
const PRICE_ROW_RATIO = '631fr 412fr';

const Container = styled.section`
  width: 100%;
  box-sizing: border-box;
  padding: 24px;
  gap: 20px;
  border: 2px dashed ${Color.KIO_ORANGE};
  border-radius: 24px;
  background: ${FestivalPassColor.EXAMPLE_BG};
  color: ${FestivalPassColor.TEXT};
  ${colFlex()}
`;

const Header = styled.header`
  padding: 14px 24px;
  gap: 18px;
  border-radius: 16px;
  background: ${FestivalPassColor.EXAMPLE_HEAD};
  ${rowFlex({ align: 'center' })}
`;

const HeaderText = styled.div`
  flex: 1;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 20px;
  line-height: 1.5;
`;

const Description = styled.p`
  margin: 0;
  color: ${FestivalPassColor.SUB_TEXT};
  font-size: 15px;
  line-height: 1.5;
`;

interface ExampleAreaProps {
  variant: 'before' | 'during';
  workspaceId: number;
  tableCount: number;
  expiresOn: string | null;
}

function ExampleArea({ variant, workspaceId, tableCount, expiresOn }: ExampleAreaProps) {
  const isBefore = variant === 'before';

  const priceRow = (
    <SplitRow ratio={PRICE_ROW_RATIO}>
      <MenuPriceCard menus={EXAMPLE_MENU_PRICES} headline="떡볶이와 감자튀김은 다른 주점보다 싸요" workspaceId={workspaceId} isExample />
      <PopularMenuCard menus={EXAMPLE_POPULAR_MENUS} workspaceId={workspaceId} isExample />
    </SplitRow>
  );

  return (
    <Container aria-label="축제 패스 예시">
      <Header>
        <PassBadge isLarge>축제 패스</PassBadge>
        <HeaderText>
          <Title>여기부터는 축제 패스를 시작하면 볼 수 있어요</Title>
          <Description>지금은 예시예요. 시작하면 우리 주점 숫자로 바뀌어요.</Description>
        </HeaderText>
        <PassBadge tone="dark" isLarge>
          예시
        </PassBadge>
      </Header>
      {isBefore && <DailySalesQuestionCard tableCount={tableCount} />}
      {isBefore && priceRow}
      <SplitRow>
        <ShortageListCard items={EXAMPLE_SOLD_OUT_ITEMS} dayWord={EXAMPLE_DAY_WORD} isExample />
        <MenuPairCard title="함께 많이 주문한 메뉴" menuPairs={EXAMPLE_MENU_PAIRS} workspaceId={workspaceId} hasHeadline isExample />
      </SplitRow>
      <PrepCard prep={EXAMPLE_PREP} tableCount={EXAMPLE_TABLE_COUNT} baseDayWord={EXAMPLE_DAY_WORD} isExample />
      <TableUsageCard usage={EXAMPLE_TABLE_USAGE} stayDifference={EXAMPLE_STAY_DIFFERENCE} dayWord={EXAMPLE_DAY_WORD} isToday isExample />
      <RankingCard metrics={EXAMPLE_METRICS} sameDayLabel={EXAMPLE_DAY_WORD} showsTip isExample />
      {!isBefore && priceRow}
      <RecapExampleBanner />
      <ExampleSettlement expiresOn={expiresOn} />
    </Container>
  );
}

export default ExampleArea;
