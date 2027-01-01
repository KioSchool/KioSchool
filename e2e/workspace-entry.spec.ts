import { APIRequestContext, Page } from '@playwright/test';
import { expect, test } from './fixtures';
import { FE_URL, removeWorkspaceMembers } from './stack';

const WORKSPACE_API_PATTERN = /\/api\/admin\/workspace\?/;
const OTHER_WORKSPACE = { name: '옆 주점', description: '옆 주점 소개' };

async function createOtherWorkspace(request: APIRequestContext) {
  const response = await request.post('/api/admin/workspace', { data: OTHER_WORKSPACE });
  expect(response.ok()).toBe(true);
  return ((await response.json()) as { id: number }).id;
}

async function changeToPostpaid(request: APIRequestContext, workspaceId: number) {
  const response = await request.put('/api/admin/workspace/setting/postpaid', { data: { workspaceId, usePostpaid: true } });
  expect(response.ok()).toBe(true);
}

function countWorkspaceRequests(page: Page) {
  const requests: string[] = [];
  page.on('request', (request) => {
    if (new URL(request.url()).pathname === '/api/admin/workspace') requests.push(request.url());
  });
  return requests;
}

// 칸에 이름표가 연결돼 있지 않아 이름표 다음에 나오는 칸을 찾는다
function getWorkspaceInfoField(page: Page, label: string) {
  return page.getByText(label, { exact: true }).locator('xpath=following::*[self::input or self::textarea][1]');
}

test('후불 주점의 실시간 주문을 바로 열어도 후불 칸 이름으로 보인다', async ({ shop, request, openAdminPage }) => {
  await changeToPostpaid(request, shop.id);
  const admin = await openAdminPage('order/realtime');

  await expect(admin.getByText('새 주문', { exact: true })).toBeVisible();
  await expect(admin.getByText('조리 중', { exact: true })).toBeVisible();
  await expect(admin.getByText('결제 완료', { exact: true })).toBeHidden();
});

test('다른 기기에서 후불로 바꾼 뒤 새로고침하면 칸 이름도 바뀐다', async ({ shop, request, openAdminPage }) => {
  const admin = await openAdminPage('');
  await expect(admin.getByText('오늘의 주문')).toBeVisible();
  await admin.goto(shop.getAdminPath('order/realtime'));
  await expect(admin.getByText('결제 완료', { exact: true })).toBeVisible();

  await changeToPostpaid(request, shop.id);
  await admin.reload();

  await expect(admin.getByText('조리 중', { exact: true })).toBeVisible();
  await expect(admin.getByText('결제 완료', { exact: true })).toBeHidden();
});

test('주점 정보 수정을 바로 열어도 저장된 값이 채워진다', async ({ shop, request, openAdminPage }) => {
  await request.put('/api/admin/workspace/info', { data: { workspaceId: shop.id, name: 'E2E 주점', description: '소개 글', notice: '공지 글' } });
  const admin = await openAdminPage('edit');

  await expect(getWorkspaceInfoField(admin, '주점명')).toHaveValue('E2E 주점');
  await expect(getWorkspaceInfoField(admin, '주점 설명')).toHaveValue('소개 글');
  await expect(getWorkspaceInfoField(admin, '공지 사항')).toHaveValue('공지 글');
});

test('다른 주점을 보던 브라우저에서 주점 정보 수정을 바로 열어도 그 주점 값이 채워지고 저장된다', async ({ request, openAdminPage }) => {
  const otherWorkspaceId = await createOtherWorkspace(request);
  const admin = await openAdminPage('');
  await expect(admin.getByText('오늘의 주문')).toBeVisible();

  await admin.goto(`/admin/workspace/${otherWorkspaceId}/edit`);
  await expect(getWorkspaceInfoField(admin, '주점명')).toHaveValue(OTHER_WORKSPACE.name);
  await expect(getWorkspaceInfoField(admin, '주점 설명')).toHaveValue(OTHER_WORKSPACE.description);

  await admin.getByRole('button', { name: '편집 완료' }).click();
  await expect(admin).toHaveURL(`${FE_URL}/admin/workspace/${otherWorkspaceId}`);
  const saved = await (await request.get('/api/admin/workspace', { params: { workspaceId: otherWorkspaceId } })).json();
  expect(saved).toMatchObject(OTHER_WORKSPACE);
});

test('다른 탭에서 다른 주점을 열어도 이 탭은 보던 주점 값을 쓴다', async ({ context, request, openAdminPage }) => {
  const otherWorkspaceId = await createOtherWorkspace(request);
  const admin = await openAdminPage('');
  await expect(admin.getByText('오늘의 주문')).toBeVisible();

  const otherTab = await context.newPage();
  await otherTab.goto(`/admin/workspace/${otherWorkspaceId}/edit`);
  await expect(getWorkspaceInfoField(otherTab, '주점명')).toHaveValue(OTHER_WORKSPACE.name);

  await expect(admin.locator('.title-container')).toContainText('E2E 주점');
  await admin.getByText('주점 정보 관리', { exact: true }).click();
  await expect(getWorkspaceInfoField(admin, '주점명')).toHaveValue('E2E 주점');
});

test('주점 정보를 불러오지 못하면 빈 수정 칸을 보이지 않는다', async ({ context, openAdminPage }) => {
  await context.route(WORKSPACE_API_PATTERN, (route) => route.abort());
  const admin = await openAdminPage('edit');

  await expect(admin.getByText('주점 정보를 불러오지 못했습니다. 새로고침해 주세요.')).toBeVisible();
  await expect(admin.getByRole('button', { name: '편집 완료' })).toBeHidden();
});

test('보던 주점이면 새로고침 때 주점 정보 조회만 실패해도 실시간 주문이 열린다', async ({ shop, context, openAdminPage }) => {
  const admin = await openAdminPage('');
  await expect(admin.getByText('오늘의 주문')).toBeVisible();

  await context.route(WORKSPACE_API_PATTERN, (route) => route.abort());
  await admin.goto(shop.getAdminPath('order/realtime'));

  await expect(admin.getByText('결제 완료', { exact: true })).toBeVisible();
});

test('오픈 준비가 끝난 주점은 상품 관리를 바로 열어 메뉴를 추가해도 그 화면에 남는다', async ({ shop, openAdminPage }) => {
  const admin = await openAdminPage('products');
  // 사진을 S3에 올리지 않도록 등록 요청은 성공으로 돌려준다
  await admin.route('**/api/admin/product', (route) => route.fulfill({ json: {} }));

  await admin.getByRole('button', { name: '일반 메뉴 추가' }).click();
  const editor = admin.getByRole('dialog', { name: '일반 메뉴 추가' });
  await editor.locator('input[type=file]').setInputFiles({ name: 'menu.png', mimeType: 'image/png', buffer: Buffer.from('menu') });
  await editor.getByLabel('메뉴명').fill('모둠 튀김');
  await editor.getByLabel('판매가').fill('12000');
  await editor.getByLabel('메뉴 설명').fill('김말이와 오징어');
  const added = admin.waitForEvent('dialog');
  const submit = editor.getByRole('button', { name: '메뉴 추가' }).click();
  const dialog = await added;
  expect(dialog.message()).toBe('상품이 추가되었습니다.');
  await dialog.accept();
  await submit;

  await expect(editor).toBeHidden();
  await expect(admin).toHaveURL(`${FE_URL}${shop.getAdminPath('products')}`);
});

test('대시보드로 들어오면 주점 정보를 한 번만 불러오고, 다른 화면으로 옮겨도 다시 부르지 않는다', async ({ context, shop }) => {
  const admin = await context.newPage();
  const requests = countWorkspaceRequests(admin);
  await admin.goto(shop.getAdminPath(''));
  await expect(admin.getByText('오늘의 주문')).toBeVisible();
  expect(requests).toHaveLength(1);

  await admin.getByText('실시간 주문 조회', { exact: true }).click();
  await expect(admin.getByText('결제 완료', { exact: true })).toBeVisible();
  expect(requests).toHaveLength(1);
});

for (const { name, path } of [
  { name: '대시보드', path: '' },
  { name: '상품 관리', path: 'products' },
]) {
  test(`접근할 수 없는 주점의 ${name}를 열면 알리고 보던 주점으로 돌려보낸다`, async ({ shop, request, openAdminPage }) => {
    const otherWorkspaceId = await createOtherWorkspace(request);
    removeWorkspaceMembers(otherWorkspaceId);
    const admin = await openAdminPage('');
    await expect(admin.getByText('오늘의 주문')).toBeVisible();

    const alerted = admin.waitForEvent('dialog');
    const opened = admin.goto(`/admin/workspace/${otherWorkspaceId}/${path}`);
    const dialog = await alerted;
    expect(dialog.message()).toBe('접근할 수 없는 워크스페이스입니다.');
    await dialog.accept();
    await opened;

    await expect(admin).toHaveURL(new RegExp(`/admin/workspace/${shop.id}/?$`));
    await expect(admin.getByText('오늘의 주문')).toBeVisible();
  });
}
