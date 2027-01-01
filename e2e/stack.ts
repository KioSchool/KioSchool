import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import * as path from 'node:path';

const E2E_DIR = import.meta.dirname;

export const FE_PORT = 3180;
export const API_PORT = 18080;
export const FE_URL = `http://localhost:${FE_PORT}`;
export const API_URL = `http://localhost:${API_PORT}/api`;
export const COMPOSE_FILE = path.join(E2E_DIR, 'docker-compose.yml');
export const ADMIN_STORAGE_STATE = path.join(E2E_DIR, '.auth/admin.json');
export const ADMIN_ACCOUNT = { loginId: 'e2e-admin', password: 'e2e-Password1!' };

const runSql = (sql: string, variables: string[] = []) =>
  execFileSync(
    'docker',
    [
      ...['compose', '-f', COMPOSE_FILE, 'exec', '-T', 'db'],
      ...['psql', '-U', 'kio', '-d', 'kio_e2e', '-q', '-tA', '-v', 'ON_ERROR_STOP=1'],
      ...variables.flatMap((variable) => ['-v', variable]),
    ],
    { input: sql, encoding: 'utf8' },
  );

export const countExecutedOneTimeScripts = () => Number(runSql('SELECT count(*) FROM executed_one_time_script'));

export function seedAdminAccount() {
  runSql(readFileSync(path.join(E2E_DIR, 'seed.sql'), 'utf8'), [`login_id=${ADMIN_ACCOUNT.loginId}`, `password=${ADMIN_ACCOUNT.password}`]);
}

// 계정이 하나뿐이라, 만든 주점의 멤버에서 빼서 접근할 수 없는 주점을 만든다
export const removeWorkspaceMembers = (workspaceId: number) =>
  runSql('DELETE FROM workspace_member WHERE workspace_id = :workspace_id', [`workspace_id=${workspaceId}`]);
