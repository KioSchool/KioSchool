import type { AuthFieldNote } from '@components/user/auth/AuthField';

const PASSWORD_REGEX = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])[a-zA-Z\d!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]{8,20}$/;

export const PASSWORD_RULE_HELP = '영문, 숫자, 특수문자를 섞어 8~20자';

export const PASSWORD_MISMATCH_MESSAGE = '비밀번호가 서로 다릅니다.';

export function getPasswordRuleError(password: string): string {
  if (password.includes(' ')) return '비밀번호에 띄어쓰기를 넣을 수 없습니다.';
  if (password && !PASSWORD_REGEX.test(password)) return '영문, 숫자, 특수문자를 섞어 8~20자로 입력해 주세요.';
  return '';
}

export function pickAuthNote(error: string | undefined, success: string, help: string): AuthFieldNote | null {
  if (error) return { text: error, kind: 'error' };
  if (success) return { text: success, kind: 'success' };
  if (help) return { text: help, kind: 'help' };
  return null;
}

export function hasAuthErrors(errors: Partial<Record<string, string>>): boolean {
  return Object.values(errors).some(Boolean);
}
