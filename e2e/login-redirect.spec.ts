import { expect, test } from './fixtures';
import { ADMIN_ACCOUNT, FE_URL } from './stack';

const EXTERNAL_HOST = 'external.test';

const REDIRECT_CASES = [
  { name: '우리 화면 주소면 그 화면으로 간다', redirectUrl: '/admin/my-info', expected: '/admin/my-info' },
  { name: '슬래시 두 개로 시작하는 외부 주소는 무시한다', redirectUrl: `//${EXTERNAL_HOST}/`, expected: '/admin' },
  { name: '역슬래시를 섞은 외부 주소는 무시한다', redirectUrl: `/\\${EXTERNAL_HOST}/`, expected: '/admin' },
  { name: '탭을 섞은 외부 주소는 무시한다', redirectUrl: `/\t/${EXTERNAL_HOST}/`, expected: '/admin' },
];

test.use({ storageState: { cookies: [], origins: [] } });

for (const { name, redirectUrl, expected } of REDIRECT_CASES) {
  test(`로그인 뒤 이동: ${name}`, async ({ page }) => {
    await page.route(`**://${EXTERNAL_HOST}/**`, (route) => route.fulfill({ body: 'external' }));

    await page.goto(`/login?redirectUrl=${encodeURIComponent(redirectUrl)}`);
    await page.getByPlaceholder(/^아이디/).fill(ADMIN_ACCOUNT.loginId);
    await page.getByPlaceholder(/^비밀번호/).fill(ADMIN_ACCOUNT.password);
    await page.getByRole('button', { name: '로그인', exact: true }).click();

    await expect(page).toHaveURL(`${FE_URL}${expected}`);
  });
}
