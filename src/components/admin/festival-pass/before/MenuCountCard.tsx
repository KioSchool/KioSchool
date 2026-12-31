import { useNavigate } from 'react-router-dom';
import { FESTIVAL_PASS_FEATURE } from '@constants/analytics';
import PassButton from '@components/admin/festival-pass/common/PassButton';
import SectionCard from '@components/admin/festival-pass/common/SectionCard';
import { getAdminProductAddPath, PRODUCT_EDITOR_VALUE } from '@constants/routes';
import BarComparison from './BarComparison';

interface MenuCountCardProps {
  workspaceId: number;
  menuCount: number;
  median: number;
}

function MenuCountCard({ workspaceId, menuCount, median }: MenuCountCardProps) {
  const navigate = useNavigate();

  return (
    <SectionCard
      title="메뉴 수"
      headline={`다른 주점은\n메뉴가 보통 ${median}개예요`}
      rightAction={
        menuCount < median && (
          <PassButton
            data-pass-feature={FESTIVAL_PASS_FEATURE.MENU_ADD}
            width={132}
            height={36}
            font={13}
            variant="outline"
            onClick={() => navigate(getAdminProductAddPath(workspaceId, PRODUCT_EDITOR_VALUE.SINGLE))}
          >
            메뉴 추가하기
          </PassButton>
        )
      }
    >
      <BarComparison
        bars={[
          { label: '우리 주점', value: menuCount, valueLabel: `${menuCount}개` },
          { label: '다른 주점', value: median, valueLabel: `${median}개쯤` },
        ]}
      />
    </SectionCard>
  );
}

export default MenuCountCard;
