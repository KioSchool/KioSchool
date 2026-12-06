import { expect, test } from '@playwright/test';
import { ADMIN_ACCOUNT, ADMIN_STORAGE_STATE, countExecutedOneTimeScripts, seedAdminAccount } from './stack';

const SCRIPTS_POLL_INTERVAL_MS = 500;
const SCRIPTS_TIMEOUT_MS = 20_000;

// API는 기동 5초 뒤 일회성 스크립트를 한꺼번에 돌린다. 빈 DB라 매번 전부 돌고, 그사이 만든 주점은 설정 행이 바뀌어 500이 난다.
test('API 일회성 스크립트가 끝나기를 기다린다', async () => {
  let previousCount = 0;
  const isSettled = () => {
    const count = countExecutedOneTimeScripts();
    const settled = count > 0 && count === previousCount;
    previousCount = count;
    return settled;
  };

  await expect.poll(isSettled, { intervals: [SCRIPTS_POLL_INTERVAL_MS], timeout: SCRIPTS_TIMEOUT_MS }).toBe(true);
});

test('운영진 로그인', async ({ page }) => {
  seedAdminAccount();

  await page.goto('/login');
  // 칸에 이름표가 연결돼 있지 않아 안내 문구로 찾되, #661 개편 전('아이디를 입력해주세요.')·후('아이디') 모두 맞게 앞부분만 본다
  await page.getByPlaceholder(/^아이디/).fill(ADMIN_ACCOUNT.loginId);
  await page.getByPlaceholder(/^비밀번호/).fill(ADMIN_ACCOUNT.password);
  await page.getByRole('button', { name: '로그인', exact: true }).click();

  await expect(page).toHaveURL(/\/admin/);
  // 동의 기록이 없으면 관리자 화면 대신 동의 화면이 떠서, 뒤 테스트가 엉뚱한 문구를 못 찾았다며 실패한다
  const user = await (await page.request.get('/api/admin/user')).json();
  expect(user.privacyConsentRequired, '시드 계정에 개인정보 동의 기록이 없습니다. e2e/seed.sql을 확인하세요.').not.toBe(true);
  await page.context().storageState({ path: ADMIN_STORAGE_STATE });
});
