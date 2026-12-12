import type { PrivacyConsentValue } from '@constants/data/privacyConsentData';

export function isPrivacyConsentComplete(consent: PrivacyConsentValue): boolean {
  return consent.ageOver14 && consent.privacyConsent;
}
