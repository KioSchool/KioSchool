import { useEffect } from 'react';
import styled from '@emotion/styled';
import { useAtomValue } from 'jotai';
import { useNavigate } from 'react-router-dom';
import PassBadge from '@components/admin/festival-pass/common/PassBadge';
import PassButton from '@components/admin/festival-pass/common/PassButton';
import PassModal from '@components/admin/festival-pass/common/PassModal';
import { trackEvent } from '@utils/analytics';
import { FESTIVAL_PASS_LOCATION, GA_EVENT } from '@constants/analytics';
import { FREE_TABLE_COUNT } from '@constants/festivalPass';
import { MAX_TABLE_COUNT } from '@constants/layout';
import { getAdminFestivalPassCheckoutPath } from '@constants/routes';
import { adminUserAtom, adminWorkspaceAtom } from '@jotai/admin/atoms';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { getFestivalPassOffer, isWorkspaceOwner } from '@utils/festivalPass';
import { formatCurrency } from '@utils/formatNumber';

const MODAL_WIDTH = 520;

const Content = styled.div`
  padding: 40px 36px 32px;
  gap: 16px;
  ${colFlex({ align: 'start' })}
`;

const Title = styled.h2`
  margin: 0;
  font-size: 26px;
  line-height: 1.45;
`;

const Description = styled.p`
  margin: 0;
  color: ${FestivalPassColor.SUB_TEXT};
  font-size: 15px;
  line-height: 1.6;
  white-space: pre-line;
`;

const PriceRow = styled.div`
  gap: 12px;
  color: ${FestivalPassColor.CAPTION};
  ${rowFlex({ align: 'center' })}
`;

const Price = styled.strong`
  color: ${FestivalPassColor.TEXT};
  font-size: 28px;
`;

const Discount = styled.span`
  color: ${Color.KIO_ORANGE_DARK};
  font-size: 14px;
  font-weight: 700;
`;

const Caption = styled.p`
  margin: 0;
  color: ${FestivalPassColor.CAPTION};
  font-size: 14px;
  line-height: 1.6;
  white-space: pre-line;
`;

const ButtonRow = styled.div`
  width: 100%;
  margin-top: 8px;
  ${rowFlex({ justify: 'space-between' })}
`;

interface TableLimitModalProps {
  requestedTableCount: number;
  onClose: () => void;
  onUseFreeCount: () => void;
}

function TableLimitModal({ requestedTableCount, onClose, onUseFreeCount }: TableLimitModalProps) {
  const navigate = useNavigate();
  const user = useAtomValue(adminUserAtom);
  const workspace = useAtomValue(adminWorkspaceAtom);
  const offer = getFestivalPassOffer(user.festivalPass);
  const isOwner = isWorkspaceOwner(user, workspace);
  const isDiscounted = offer !== null && offer.price < offer.regularPrice;
  const { id: workspaceId } = workspace;

  useEffect(() => {
    trackEvent(GA_EVENT.FESTIVAL_PASS_ENTRY_VIEW, { workspace_id: workspaceId, location: FESTIVAL_PASS_LOCATION.TABLE_LIMIT });
  }, [workspaceId]);

  const nextPriceLine = isDiscounted ? `\n${offer.nextSeasonLabel}부터 ${formatCurrency(offer.regularPrice)}` : '';

  return (
    <PassModal title="테이블을 더 만들려면 축제 패스가 필요해요" width={MODAL_WIDTH} onClose={onClose}>
      <Content>
        <PassBadge>축제 패스</PassBadge>
        <Title>
          테이블 {requestedTableCount}개를 쓰려면
          <br />
          축제 패스가 필요해요
        </Title>
        <Description>
          {`축제 패스를 시작하면 테이블을 ${MAX_TABLE_COUNT}개까지 만들 수 있어요.\n축제 준비부터 결산까지 돕는 다양한 기능도 쓸 수 있어요.`}
        </Description>
        {offer && (
          <PriceRow>
            {isDiscounted && <del>{formatCurrency(offer.regularPrice)}</del>}
            <Price>{formatCurrency(offer.price)}</Price>
            {isDiscounted && (
              <Discount>
                {offer.seasonLabel} {offer.discountPercent}% 할인
              </Discount>
            )}
          </PriceRow>
        )}
        {offer && <Caption>{`${offer.expiresOnLabel}까지 내 계정의 모든 주점에서 사용${nextPriceLine}`}</Caption>}
        {!isOwner && <Caption>주점을 만든 계정으로 로그인하면 시작할 수 있어요</Caption>}
        <ButtonRow>
          <PassButton width={216} height={48} font={15} variant="plain" onClick={onUseFreeCount}>
            무료로 {FREE_TABLE_COUNT}개만 만들기
          </PassButton>
          <PassButton
            width={216}
            height={48}
            font={15}
            disabled={!isOwner}
            onClick={() => navigate(getAdminFestivalPassCheckoutPath(workspaceId, FESTIVAL_PASS_LOCATION.TABLE_LIMIT))}
          >
            축제 패스 시작하기
          </PassButton>
        </ButtonRow>
      </Content>
    </PassModal>
  );
}

export default TableLimitModal;
