import styled from '@emotion/styled';
import { useNavigate } from 'react-router-dom';
import { FESTIVAL_PASS_FEATURE } from '@constants/analytics';
import type { MenuPairs } from '@@types/festivalPass';
import PassButton from '@components/admin/festival-pass/common/PassButton';
import { getAdminProductAddPath, PRODUCT_EDITOR_VALUE } from '@constants/routes';
import { FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { formatNumber } from '@utils/formatNumber';
import { withAndParticle } from '@utils/koreanParticle';

const Container = styled.div`
  width: 100%;
  margin-top: auto;
  padding-top: 22px;
  gap: 20px;
  border-top: 1px solid ${FestivalPassColor.DARK_LINE};
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const TextGroup = styled.div`
  gap: 4px;
  color: ${FestivalPassColor.DARK_TEXT};
  font-size: 14px;
  ${colFlex()}
`;

const Title = styled.strong`
  color: #ffffff;
  font-size: 19px;
  line-height: 1.5;
`;

interface SetMenuTaskProps {
  workspaceId: number;
  menuPairs: MenuPairs;
  dayWord: string;
}

function SetMenuTask({ workspaceId, menuPairs, dayWord }: SetMenuTaskProps) {
  const navigate = useNavigate();
  const [topPair] = menuPairs.pairs;
  if (!topPair) return null;

  const [first, second] = topPair.products;

  return (
    <Container>
      <TextGroup>
        다음 할 일
        <Title>
          {withAndParticle(first.name)} {second.name} 세트를 추천드려요
        </Title>
        {dayWord} 주문 {formatNumber(menuPairs.orderCount)}건 중 {topPair.orderCount}건에서 함께 주문
      </TextGroup>
      <PassButton
        data-pass-feature={FESTIVAL_PASS_FEATURE.SET_MENU}
        width={144}
        height={47}
        font={15}
        onClick={() => navigate(getAdminProductAddPath(workspaceId, PRODUCT_EDITOR_VALUE.SET))}
      >
        세트 메뉴 만들기
      </PassButton>
    </Container>
  );
}

export default SetMenuTask;
