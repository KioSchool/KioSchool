export interface PrivacyConsentSummaryRow {
  label: string;
  value: string;
}

export type PrivacyConsentVariant = 'register' | 'admin';

export interface PrivacyConsentValue {
  ageOver14: boolean;
  privacyConsent: boolean;
}

export const EMPTY_PRIVACY_CONSENT: PrivacyConsentValue = { ageOver14: false, privacyConsent: false };

// 개인정보 보호법 제15조 2항이 정한 고지 항목(목적·항목·보유 기간·거부 시 불이익). 처리방침 2번 표의 '주점 운영진 회원' 행과 맞춰야 한다
export const PRIVACY_CONSENT_SUMMARY: PrivacyConsentSummaryRow[] = [
  { label: '수집 목적', value: '회원 관리, 주점 운영 기능 제공, 서비스 공지' },
  { label: '수집 항목', value: '아이디, 비밀번호, 이름, 이메일, 메일 수신 거부 여부' },
  { label: '보유 기간', value: '회원 탈퇴 시까지' },
];

export const ALL_AGREE_LABEL = '모두 동의합니다';
export const REQUIRED_TAG = '필수';
export const AGE_CONFIRM_LABEL = '만 14세 이상입니다';
export const PRIVACY_CONSENT_LABEL = '개인정보 수집·이용 동의';

export const REGISTER_PRIVACY_REFUSAL_NOTICE = '동의를 거부할 수 있으며, 거부하면 가입할 수 없습니다.';
export const ADMIN_PRIVACY_REFUSAL_NOTICE = '동의를 거부할 수 있으며, 거부하면 주점 관리 화면을 이용할 수 없습니다.';
