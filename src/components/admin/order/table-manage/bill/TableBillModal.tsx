import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import styled from '@emotion/styled';
import { useAtomValue } from 'jotai';
import { RiCloseLargeLine } from '@remixicon/react';
import NewCommonButton from '@components/common/button/NewCommonButton';
import OnboardingActionHighlight from '@components/admin/order/table-manage/common/OnboardingActionHighlight';
import OrderViewTabs from '@components/admin/order/table-manage/detail/OrderViewTabs';
import { PAY_METHOD_STYLE } from '@constants/data/payMethods';
import useAdminUser from '@hooks/admin/useAdminUser';
import useConfirm from '@hooks/useConfirm';
import { MODAL_ROOT_KEY } from '@hooks/useModal';
import { adminUserAtom } from '@jotai/admin/atoms';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { expandButtonStyle } from '@styles/buttonStyles';
import { calculateDuration, formatKoreanTime } from '@utils/formatDate';
import { formatCurrency } from '@utils/formatNumber';
import { getAvailablePayMethods, isPayApp } from '@utils/payMethods';
import { BillDiscount, getBillMenuLines, getBillOrders, getBillPayUrl, getDiscountTotal, getOrdersTotal, ORDER_VIEW, OrderView } from '@utils/tableBill';
import { Account, Order, OrderSession } from '@@types/index';
import TableBillMenuList from './TableBillMenuList';
import TableBillOrderList from './TableBillOrderList';
import TableBillDiscountSection from './TableBillDiscountSection';
import TableBillQrBox from './TableBillQrBox';
import TableBillQrModal from './TableBillQrModal';

const ORDER_LIST_HEIGHT_PX = 256;
const BANK_COPY_LABEL = '계좌 복사';

const Layer = styled.div``;

const Overlay = styled.div<{ isHidden: boolean }>`
  position: fixed;
  inset: 0;
  visibility: ${({ isHidden }) => (isHidden ? 'hidden' : 'visible')};
  background-color: rgba(70, 74, 77, 0.3);
  backdrop-filter: blur(2px);
  z-index: 2000;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const Modal = styled.div`
  width: 520px;
  max-height: calc(100vh - 64px);
  overflow-y: auto;
  background-color: ${Color.WHITE};
  border: 1px solid ${Color.BORDER_GREY};
  border-radius: 10px;
  box-shadow: 0 4px 20px 0 rgba(92, 92, 92, 0.05);
  ${colFlex()}
`;

const Header = styled.div`
  padding: 20px 30px 14px 30px;
  border-bottom: 1px solid ${Color.BORDER_GREY};
  color: ${Color.TEXT_DEFAULT};
  gap: 8px;
  ${colFlex()}
`;

const HeaderTitle = styled.div`
  width: 100%;
  font-size: 16px;
  font-weight: 800;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const HeaderDescription = styled.div`
  font-size: 14px;
  color: ${Color.TEXT_SUBTLE};
`;

const CloseIcon = styled(RiCloseLargeLine)`
  width: 16px;
  height: 16px;
  ${expandButtonStyle}
`;

const Body = styled.div`
  padding: 18px 30px;
  gap: 18px;
  ${colFlex()}
`;

const Section = styled.div`
  gap: 8px;
  ${colFlex()}
`;

const ListBox = styled.div`
  height: ${ORDER_LIST_HEIGHT_PX}px;
  overflow-y: auto;
  ${colFlex()}
`;

const SubTotal = styled.div`
  padding-top: 8px;
  border-top: 1px dashed ${Color.BORDER_GREY};
  font-size: 13px;
  font-weight: 700;
  color: ${Color.TEXT_SUBTLE};
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const TotalBox = styled.div`
  padding: 14px 16px;
  border-radius: 12px;
  background-color: ${Color.LIGHT_GREY};
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const TotalLabel = styled.div`
  font-size: 16px;
  font-weight: 800;
  color: ${Color.TEXT_STRONG};
`;

const TotalAmount = styled.div`
  font-size: 26px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: ${Color.TEXT_STRONG};
`;

const Footer = styled.div`
  padding: 0 30px 26px 30px;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const getPayMethodsText = (account: Account | null) =>
  getAvailablePayMethods(account)
    .map((method) => (isPayApp(method) ? PAY_METHOD_STYLE[method].label : BANK_COPY_LABEL))
    .join(' · ');

interface TableBillModalProps {
  workspaceId: string;
  tableNumber: number;
  session: OrderSession;
  orders: Order[];
  onClose: () => void;
  onSettle: () => void;
  highlightSettle?: boolean;
}

function TableBillModal({ workspaceId, tableNumber, session, orders, onClose, onSettle, highlightSettle = false }: TableBillModalProps) {
  const { fetchAdminUser } = useAdminUser();
  const account = useAtomValue(adminUserAtom).account;
  const [view, setView] = useState<OrderView>(ORDER_VIEW.MENU);
  const [discounts, setDiscounts] = useState<BillDiscount[]>([]);
  const [isQrExpanded, setIsQrExpanded] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const nextDiscountIdRef = useRef(0);

  const billOrders = getBillOrders(orders);
  const orderTotal = getOrdersTotal(billOrders);
  const total = orderTotal - getDiscountTotal(discounts);
  const totalText = formatCurrency(total);
  const payUrl = getBillPayUrl(workspaceId, tableNumber, total);
  const methodsText = getPayMethodsText(account);
  const canPayWithQr = total > 0 && methodsText.length > 0;
  const title = `${tableNumber}번 테이블 계산서`;
  const usedTime = calculateDuration(new Date(session.createdAt), new Date());
  const description = `${formatKoreanTime(session.createdAt)}부터 · ${usedTime} 이용 · 주문 ${billOrders.length}건`;
  const subTotalLabel = view === ORDER_VIEW.ORDER ? '주문 합계' : '메뉴 합계';

  const { ConfirmModal: SettleConfirmModal, confirm: confirmSettle } = useConfirm({
    title: `${tableNumber}번 테이블 계산을 끝낼까요?`,
    description: `총액 ${totalText} · 계산을 끝내면 테이블 사용도 함께 종료됩니다.`,
    okText: '계산 완료',
    cancelText: '취소',
  });

  useEffect(() => {
    fetchAdminUser();
  }, []);

  const handleAddDiscount = (reason: string, amount: number) => {
    nextDiscountIdRef.current += 1;
    const id = nextDiscountIdRef.current;
    setDiscounts((prev) => [...prev, { id, reason, amount }]);
  };

  const handleRemoveDiscount = (id: number) => {
    setDiscounts((prev) => prev.filter((discount) => discount.id !== id));
  };

  // 공용 확인창이 계산서보다 아래 층에 떠서, 확인하는 동안 계산서를 숨겨 두고 취소하면 할인까지 그대로 다시 보여 준다
  const handleSettle = async () => {
    setIsConfirming(true);
    const confirmed = await confirmSettle();
    setIsConfirming(false);
    if (confirmed) onSettle();
  };

  const modalNode = (
    <Layer>
      <Overlay isHidden={isConfirming} onClick={onClose}>
        <Modal role="dialog" aria-label={title} onClick={(event) => event.stopPropagation()}>
          <Header>
            <HeaderTitle>
              {title}
              <CloseIcon onClick={onClose} />
            </HeaderTitle>
            <HeaderDescription>{description}</HeaderDescription>
          </Header>
          <Body>
            <Section>
              <OrderViewTabs value={view} onChange={setView} />
              <ListBox>
                {view === ORDER_VIEW.ORDER && <TableBillOrderList orders={billOrders} />}
                {view === ORDER_VIEW.MENU && <TableBillMenuList lines={getBillMenuLines(billOrders)} />}
              </ListBox>
              <SubTotal>
                <span>{subTotalLabel}</span>
                <span>{formatCurrency(orderTotal)}</span>
              </SubTotal>
            </Section>
            <TableBillDiscountSection discounts={discounts} maxAmount={total} onAdd={handleAddDiscount} onRemove={handleRemoveDiscount} />
            <TotalBox>
              <TotalLabel>총액</TotalLabel>
              <TotalAmount>{totalText}</TotalAmount>
            </TotalBox>
            {canPayWithQr && <TableBillQrBox url={payUrl} amountText={totalText} methodsText={methodsText} onExpand={() => setIsQrExpanded(true)} />}
          </Body>
          <Footer>
            <NewCommonButton size="sm" color="blue_gray" onClick={onClose}>
              닫기
            </NewCommonButton>
            <OnboardingActionHighlight active={highlightSettle}>
              <NewCommonButton size="sm" onClick={handleSettle}>
                계산 완료
              </NewCommonButton>
            </OnboardingActionHighlight>
          </Footer>
        </Modal>
      </Overlay>
      {isQrExpanded && (
        <TableBillQrModal tableNumber={tableNumber} url={payUrl} amountText={totalText} methodsText={methodsText} onClose={() => setIsQrExpanded(false)} />
      )}
      <SettleConfirmModal />
    </Layer>
  );

  const modalRoot = document.getElementById(MODAL_ROOT_KEY);
  return modalRoot ? createPortal(modalNode, modalRoot) : modalNode;
}

export default TableBillModal;
