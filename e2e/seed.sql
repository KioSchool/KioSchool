-- 주점을 만들 수 있는 운영진 계정 하나. 주점·테이블·상품은 테스트마다 API로 새로 만든다.
CREATE EXTENSION IF NOT EXISTS pgcrypto;

WITH new_bank AS (
  INSERT INTO bank (created_at, updated_at, name, code)
  VALUES (now(), now(), 'E2E은행', '000')
  RETURNING id
), new_account AS (
  INSERT INTO account (created_at, updated_at, bank_id, account_number, account_holder)
  SELECT now(), now(), id, '1234567890', '김키오' FROM new_bank
  RETURNING id
)
INSERT INTO "user" (created_at, updated_at, login_id, login_password, name, email, role, account_id)
SELECT now(), now(), :'login_id', crypt(:'password', gen_salt('bf')), '김키오', 'e2e@example.com', 1, id FROM new_account;
