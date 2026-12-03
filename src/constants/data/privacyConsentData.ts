import { ADMIN_MEMBER_PRIVACY_ITEMS, ADMIN_MEMBER_PRIVACY_RETENTION } from './privacyPolicy';

export interface PrivacyConsentSummaryRow {
  label: string;
  value: string;
}

// 개인정보 보호법상 동의를 받을 때 알려야 하는 항목(목적·항목·보유 기간·거부 시 불이익). 거부 시 불이익은 화면마다 달라 따로 넘긴다
export const PRIVACY_CONSENT_SUMMARY: PrivacyConsentSummaryRow[] = [
  { label: '수집 항목', value: ADMIN_MEMBER_PRIVACY_ITEMS },
  { label: '이용 목적', value: '회원 관리(가입 확인, 로그인, 비밀번호 재설정), 주점 운영 기능 제공, 서비스 공지와 운영 안내' },
  { label: '보유 기간', value: ADMIN_MEMBER_PRIVACY_RETENTION },
];

export const REGISTER_PRIVACY_REFUSAL_NOTICE = '동의하지 않으면 가입할 수 없어요.';
export const ADMIN_PRIVACY_REFUSAL_NOTICE = '동의하지 않으면 주점 관리 화면을 쓸 수 없어요. 탈퇴는 마이페이지에서 할 수 있어요.';
