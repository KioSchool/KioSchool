import { expect, Page } from '@playwright/test';

export async function addToBasket(page: Page, productName: string) {
  // 담기 버튼은 상품 이미지 위 아이콘이라 이름이 없다. 빼기·담기 순서로 있다
  await page.locator('.product-card-container', { hasText: productName }).locator('.image-container svg').last().click();
}

export async function goToCheckout(page: Page) {
  await page.getByRole('button', { name: /원 장바구니$/ }).click();
  await page.getByRole('button', { name: /원 주문하기$/ }).click();
}

export async function payByBankTransfer(page: Page, customerName: string) {
  await page.getByRole('radio', { name: '계좌이체' }).click();
  await page.getByPlaceholder('예: 홍길동').fill(customerName);
  await page.getByRole('button', { name: /주문하고 계좌 보기$/ }).click();
  await page.waitForURL(/\/order-wait/);
  return new URL(page.url()).searchParams.get('orderId') ?? '';
}

export async function startTable(page: Page) {
  // 목록의 빠른 시작 버튼과 이름이 같다. 상세 패널이 빈 테이블이 된 뒤라야 마지막 버튼이 패널 버튼이다
  await expect(page.getByText('손님이 앉으면 사용을 시작하세요.')).toBeVisible();
  await page.getByRole('button', { name: '사용 시작' }).last().click();
}

export async function openEndConfirm(page: Page) {
  await page.getByRole('button', { name: '사용 종료' }).click();
}

export async function confirmEnd(page: Page) {
  await page.getByRole('button', { name: '종료', exact: true }).click();
}
