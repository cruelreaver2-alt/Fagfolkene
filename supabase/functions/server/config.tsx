/**
 * Company Information
 */
export const COMPANY_INFO = {
  NAME: 'Håndtverkeren AS',
  ORG_NUMBER: '123 456 789',
  ADDRESS: 'Testveien 123',
  POSTAL_CODE: '0123',
  CITY: 'Oslo',
  COUNTRY: 'Norge',
  PHONE: '+47 123 45 678',
};

/**
 * Platform URLs
 */
export const URLS = {
  base: 'https://handtverkeren.no',
  about: 'https://handtverkeren.no/om-oss',
  privacy: 'https://handtverkeren.no/personvern',
  terms: 'https://handtverkeren.no/vilkar',
  unsubscribe: 'https://handtverkeren.no/avslutt-abonnement',
  signup: 'https://handtverkeren.no/registrer',
};

/**
 * Email Configuration
 */
export const EMAIL_CONFIG = {
  from: 'Håndtverkeren <no-reply@handtverkeren.no>',
  supportEmail: 'support@handtverkeren.no',
  replyTo: 'kontakt@handtverkeren.no',
};

/**
 * Generate signup URL with optional invite code
 */
export function getSignupUrl(inviteCode?: string): string {
  if (inviteCode) {
    return `${URLS.signup}?invite=${inviteCode}`;
  }
  return URLS.signup;
}