import { URLS } from '@constants/urls';

interface MarketingOrganizationSchema {
  '@context': 'https://schema.org';
  '@type': 'Organization';
  name: string;
  url: string;
  logo: string;
  sameAs: string[];
  description: string;
}

interface MarketingWebsiteSchema {
  '@context': 'https://schema.org';
  '@type': 'WebSite';
  name: string;
  url: string;
  description: string;
  inLanguage: string;
}

interface MarketingServiceSchema {
  '@context': 'https://schema.org';
  '@type': 'Service';
  name: string;
  serviceType: string;
  provider: {
    '@type': 'Organization';
    name: string;
  };
  areaServed: string;
  audience: {
    '@type': 'Audience';
    audienceType: string;
  };
  description: string;
  url: string;
}

interface MarketingHeadElement {
  type: string;
  props: Record<string, string>;
  children?: string;
}

export interface MarketingSeoConfigEntry {
  title: string;
  description: string;
  canonicalUrl: string;
  ogImageUrl: string;
  structuredData: object[];
}

const MARKETING_OG_IMAGE_URL = `${URLS.EXTERNAL.KIO_SCHOOL}/preview.png`;
const PRODUCTION_ENVIRONMENT = 'production';

export const MARKETING_ROBOTS_CONTENT = import.meta.env.VITE_ENVIRONMENT === PRODUCTION_ENVIRONMENT ? 'index, follow' : 'noindex, nofollow';

const ORGANIZATION_SCHEMA: MarketingOrganizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: '키오스쿨',
  url: URLS.EXTERNAL.KIO_SCHOOL,
  logo: `${URLS.EXTERNAL.KIO_SCHOOL}/logo192.png`,
  sameAs: [URLS.EXTERNAL.INSTAGRAM, URLS.EXTERNAL.YOUTUBE],
  description: '대학 축제 주점을 위한 QR 주문, 실시간 주문 관리, 자동 정산 서비스',
};

const WEBSITE_SCHEMA: MarketingWebsiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: '키오스쿨',
  url: URLS.EXTERNAL.KIO_SCHOOL,
  description: '대학 축제 주점을 위한 QR 주문 서비스 키오스쿨',
  inLanguage: 'ko-KR',
};

const SERVICE_SCHEMA: MarketingServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: '키오스쿨',
  serviceType: '대학 축제 주점 QR 주문 서비스',
  provider: {
    '@type': 'Organization',
    name: '키오스쿨',
  },
  areaServed: 'KR',
  audience: {
    '@type': 'Audience',
    audienceType: '대학 축제 주점 운영자 및 학생회',
  },
  description: '대학 축제 주점을 위한 QR 주문, 실시간 주문 관리, 자동 정산, 테이블 관리 서비스',
  url: `${URLS.EXTERNAL.KIO_SCHOOL}/info`,
};

export type MarketingSeoKey = 'home' | 'info' | 'privacy' | 'refundPolicy' | 'demo';

type MarketingSeoConfig = Record<MarketingSeoKey, MarketingSeoConfigEntry>;

export const MARKETING_SEO: MarketingSeoConfig = {
  home: {
    title: '키오스쿨 | 대학 축제 주점 QR 주문·실시간 주문 관리 서비스',
    description: '대학 축제 주점을 위한 QR 주문 서비스 키오스쿨. 테이블 주문, 실시간 주문 관리, 자동 정산까지 한 번에 운영하세요.',
    canonicalUrl: URLS.EXTERNAL.KIO_SCHOOL,
    ogImageUrl: MARKETING_OG_IMAGE_URL,
    structuredData: [WEBSITE_SCHEMA, ORGANIZATION_SCHEMA],
  },
  info: {
    title: '키오스쿨 소개 | 대학 축제 주점 운영을 위한 QR 주문 서비스',
    description: '키오스쿨의 QR 주문, 실시간 주문 관리, 자동 정산, 테이블 관리 기능을 확인하세요. 대학 축제 주점 운영을 더 쉽고 안정적으로 바꿉니다.',
    canonicalUrl: `${URLS.EXTERNAL.KIO_SCHOOL}/info`,
    ogImageUrl: MARKETING_OG_IMAGE_URL,
    structuredData: [ORGANIZATION_SCHEMA, SERVICE_SCHEMA],
  },
  privacy: {
    title: '개인정보처리방침 | 키오스쿨',
    description: '키오스쿨이 처리하는 개인정보의 항목과 목적, 보유 기간, 이용자의 권리를 안내합니다.',
    canonicalUrl: `${URLS.EXTERNAL.KIO_SCHOOL}/privacy`,
    ogImageUrl: MARKETING_OG_IMAGE_URL,
    structuredData: [ORGANIZATION_SCHEMA],
  },
  refundPolicy: {
    title: '축제 패스 환불 규정 | 키오스쿨',
    description: '축제 패스를 환불받을 수 있는 때와 환불받는 방법을 안내합니다.',
    canonicalUrl: `${URLS.EXTERNAL.KIO_SCHOOL}/refund-policy`,
    ogImageUrl: MARKETING_OG_IMAGE_URL,
    structuredData: [ORGANIZATION_SCHEMA],
  },
  demo: {
    title: '1분 체험 | 키오스쿨',
    description: '7번 테이블 손님 한 팀을 받으며 키오스쿨의 주문 흐름을 직접 눌러 보세요. 가입 없이 1분이면 끝나고, 실제 주문이나 송금은 발생하지 않습니다.',
    canonicalUrl: `${URLS.EXTERNAL.KIO_SCHOOL}/demo`,
    ogImageUrl: MARKETING_OG_IMAGE_URL,
    structuredData: [ORGANIZATION_SCHEMA],
  },
};

const MARKETING_SEO_KEY_BY_PATHNAME: Record<string, MarketingSeoKey> = {
  '/info': 'info',
  '/privacy': 'privacy',
  '/refund-policy': 'refundPolicy',
  '/demo': 'demo',
};

export function getMarketingSeoKeyByPathname(pathname: string): MarketingSeoKey {
  return MARKETING_SEO_KEY_BY_PATHNAME[pathname] ?? 'home';
}

export function getMarketingSeoByPathname(pathname: string): MarketingSeoConfigEntry {
  return MARKETING_SEO[getMarketingSeoKeyByPathname(pathname)];
}

export function getMarketingHeadElements(pathname: string): Set<MarketingHeadElement> {
  const seo = getMarketingSeoByPathname(pathname);
  const headElements: MarketingHeadElement[] = [
    { type: 'meta', props: { name: 'description', content: seo.description } },
    { type: 'meta', props: { name: 'robots', content: MARKETING_ROBOTS_CONTENT } },
    { type: 'link', props: { rel: 'canonical', href: seo.canonicalUrl } },
    { type: 'meta', props: { property: 'og:type', content: 'website' } },
    { type: 'meta', props: { property: 'og:site_name', content: '키오스쿨' } },
    { type: 'meta', props: { property: 'og:title', content: seo.title } },
    { type: 'meta', props: { property: 'og:description', content: seo.description } },
    { type: 'meta', props: { property: 'og:url', content: seo.canonicalUrl } },
    { type: 'meta', props: { property: 'og:image', content: seo.ogImageUrl } },
    { type: 'meta', props: { name: 'twitter:card', content: 'summary_large_image' } },
    { type: 'meta', props: { name: 'twitter:title', content: seo.title } },
    { type: 'meta', props: { name: 'twitter:description', content: seo.description } },
    { type: 'meta', props: { name: 'twitter:image', content: seo.ogImageUrl } },
  ];

  seo.structuredData.forEach((item) => {
    headElements.push({
      type: 'script',
      props: { type: 'application/ld+json' },
      children: JSON.stringify(item),
    });
  });

  return new Set(headElements);
}
