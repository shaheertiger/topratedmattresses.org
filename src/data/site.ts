// Single source of truth for the site's contact and identity details.
// NOTE: this mailbox must exist before launch (Cloudflare Email Routing can forward
// it for free). It is shown publicly on /contact/ and used in the Organization schema.
export const CONTACT_EMAIL = 'editors@topratedmattresses.org';
export const SITE_NAME = 'Top Rated Mattresses';
export const SITE_URL = 'https://www.topratedmattresses.org';
export const FOUNDED = '2026';
// AdSense is not approved yet. While this is false no ad slot, ad script or ad
// spacing is rendered (the verification meta tag stays). Flip to true once approved.
export const ADS_ENABLED = false;
