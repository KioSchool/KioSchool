// vite.config.ts도 불러 쓰므로 @ 별칭 import를 두지 않는다
export const PRERENDER_ROUTES = ['/', '/info', '/privacy', '/refund-policy', '/demo'] as const;

export type PrerenderRoute = typeof PRERENDER_ROUTES[number];
