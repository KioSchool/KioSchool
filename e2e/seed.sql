-- 주점을 만들 수 있는 운영진 계정 하나. 주점·테이블·상품은 테스트마다 API로 새로 만든다.
-- 개인정보 동의까지 끝낸 계정이어야 관리자 화면 대신 동의 화면이 뜨지 않는다.
-- login_id에 unique 제약이 없어, 스택을 띄워 둔 채 다시 돌려도 계정이 둘이 되지 않게 이미 있으면 건너뛴다.
CREATE EXTENSION IF NOT EXISTS pgcrypto;

WITH new_bank AS (
  INSERT INTO bank (created_at, updated_at, name, code)
  SELECT now(), now(), 'E2E은행', '000'
  WHERE NOT EXISTS (SELECT 1 FROM "user" WHERE login_id = :'login_id')
  RETURNING id
), new_account AS (
  INSERT INTO account (created_at, updated_at, bank_id, account_number, account_holder)
  SELECT now(), now(), id, '1234567890', '김키오' FROM new_bank
  RETURNING id
)
INSERT INTO "user" (created_at, updated_at, login_id, login_password, name, email, role, account_id,
                    privacy_consented_at, privacy_policy_version, age_over_14_confirmed_at)
SELECT now(), now(), :'login_id', crypt(:'password', gen_salt('bf')), '김키오', 'e2e@example.com', 1, id,
       now(), '2026년 11월 10일', now() FROM new_account;
