import { addToBasket, confirmEnd, goToCheckout, openEndConfirm, payByBankTransfer, startTable } from './actions';
import { expect, test } from './fixtures';

const TABLE_PATH = 'table/realtime?tableNo=1';

test('사용을 시작한 테이블에서만 주문할 수 있다', async ({ openAdminPage, openCustomerPage }) => {
  const admin = await openAdminPage(TABLE_PATH);
  const customer = await openCustomerPage(1);
  await addToBasket(customer, '콜라');

  const blocked = customer.waitForEvent('dialog');
  const checkout = goToCheckout(customer);
  const dialog = await blocked;
  expect(dialog.message()).toContain('아직 주문을 받을 수 없는 테이블입니다');
  await dialog.accept();
  await checkout;

  await startTable(admin);
  await expect(admin.getByRole('button', { name: '사용 종료' })).toBeVisible();

  await customer.getByRole('button', { name: /원 주문하기$/ }).click();
  await payByBankTransfer(customer, '홍길동');
});

test('주문이 있는 테이블은 사용을 종료하면 비워지고 집계가 남는다', async ({ shop, openAdminPage, openCustomerPage }) => {
  await shop.startTable(1);
  const customer = await openCustomerPage(1);
  await addToBasket(customer, '콜라');
  await goToCheckout(customer);
  await payByBankTransfer(customer, '홍길동');

  const admin = await openAdminPage(TABLE_PATH);
  await expect(admin.getByText('2,000원').first()).toBeVisible();
  const ended = admin.waitForResponse(/\/order\/session\/end$/);
  await openEndConfirm(admin);
  await confirmEnd(admin);

  expect(await (await ended).json()).toMatchObject({ orderCount: 1, totalOrderPrice: 2000, ghostType: 'NONE' });
  await expect(admin.getByText('아직 주문을 받을 수 없는 테이블입니다')).toBeVisible();
  expect((await shop.getTable(1)).orderSession).toBeNull();
});

test('주문이 없는 테이블은 저장 방법을 고른 뒤 종료된다', async ({ shop, openAdminPage }) => {
  await shop.startTable(1);
  const admin = await openAdminPage(TABLE_PATH);
  await openEndConfirm(admin);
  await confirmEnd(admin);

  await expect(admin.getByText('주문 내역이 없는 세션입니다.')).toBeVisible();
  expect((await shop.getTable(1)).orderSession).not.toBeNull();

  const ended = admin.waitForResponse(/\/order\/session\/end$/);
  await admin.getByRole('button', { name: '무효한 세션으로 저장' }).click();
  expect(await (await ended).json()).toMatchObject({ ghostType: 'USER' });
  expect((await shop.getTable(1)).orderSession).toBeNull();
});

test('오래된 화면에서 앞 손님 사용을 종료해도 새 손님 테이블은 그대로다', async ({ shop, openAdminPage, openCustomerPage }) => {
  await shop.startTable(1);
  const customer = await openCustomerPage(1);
  await addToBasket(customer, '콜라');
  await goToCheckout(customer);
  await payByBankTransfer(customer, '앞손님');

  const stale = await openAdminPage(TABLE_PATH);
  await openEndConfirm(stale);
  await expect(stale.getByText('세션을 종료하시겠습니까?')).toBeVisible();

  const admin = await openAdminPage(TABLE_PATH);
  await openEndConfirm(admin);
  await confirmEnd(admin);
  await startTable(admin);
  await expect(admin.getByRole('button', { name: '사용 종료' })).toBeVisible();
  const current = (await shop.getTable(1)).orderSession;

  const lateEnd = stale.waitForResponse(/\/order\/session\/end$/);
  await confirmEnd(stale);
  expect((await lateEnd).ok()).toBe(true);

  expect((await shop.getTable(1)).orderSession).toEqual(current);
  await expect(stale.getByRole('button', { name: '사용 종료' })).toBeVisible();
});
