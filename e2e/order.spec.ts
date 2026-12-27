import { addToBasket, goToCheckout, payByBankTransfer } from './actions';
import { expect, test } from './fixtures';

// 손님 대기 화면은 5초마다 주문 상태를 다시 묻는다
const WAIT_POLL_TIMEOUT_MS = 15_000;

test('손님 주문이 운영진 화면에 바로 뜨고 입금 확인과 서빙까지 이어진다', async ({ shop, openAdminPage, openCustomerPage }) => {
  await shop.startTable(1);
  const admin = await openAdminPage('order/realtime');
  await expect(admin.getByText('현재 표시할 주문 내역이 없습니다.')).toHaveCount(3);

  const customer = await openCustomerPage(1);
  await addToBasket(customer, '닭꼬치');
  await addToBasket(customer, '닭꼬치');
  await addToBasket(customer, '콜라');
  await goToCheckout(customer);
  const orderId = await payByBankTransfer(customer, '홍길동');
  await expect(customer.getByText('송금을 확인하고 있어요')).toBeVisible();
  await expect(customer.getByText('10,000원').first()).toBeVisible();

  await expect(admin.getByText('홍길동')).toBeVisible();
  await expect(admin.getByText('총 10,000원')).toBeVisible();

  await admin.getByText('홍길동').click();
  await admin.locator('#kioschool-modal-root').getByRole('button', { name: '결제 확인' }).click();
  await expect(admin.getByText('1번 테이블')).toBeVisible();
  expect(await shop.getOrderStatus(orderId)).toBe('PAID');
  await expect(customer).toHaveURL(/\/order-complete/, { timeout: WAIT_POLL_TIMEOUT_MS });

  await admin.getByText('1번 테이블').click();
  await admin.getByRole('button', { name: '서빙 완료' }).click();
  await expect(admin.getByText('주문번호 1')).toBeVisible();
  expect(await shop.getOrderStatus(orderId)).toBe('SERVED');
});
