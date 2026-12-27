import { USER_ROUTES } from '@constants/routes';

export const REDIRECT_URL_PARAM = 'redirectUrl';

// 브라우저는 주소의 역슬래시를 슬래시로 읽고 탭·줄바꿈은 지우므로 '/\host'도 외부 주소가 된다
const EXTERNAL_URL_PATTERN = /^\/[\t\n\r]*[\\/]/;

export const sanitizeRedirectUrl = (raw: string | null | undefined): string | null => {
  if (!raw) return null;
  if (!raw.startsWith('/') || EXTERNAL_URL_PATTERN.test(raw)) return null;

  const path = raw.split('?')[0].split('#')[0];
  if (path === USER_ROUTES.LOGIN) return null;

  return raw;
};
