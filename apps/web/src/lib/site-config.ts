export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.wtfearb.com').replace(
  /\/$/,
  ''
);
export const STUDIO_EMAIL = 'hello@wtfearb.com';
/** Back-end mail (Resend sender, SMTP login, lead-alert inbox) stays on wtfearb.tech, the only domain verified in Resend. Switch once wtfearb.com is verified there. */
export const MAIL_FROM_ADDRESS = 'hello@wtfearb.tech';
export const SUPPORT_EMAIL = 'contactsupport@wtfearb.com';
export const WHATSAPP_NUMBER_DISPLAY = '+91 9346316627';
export const WHATSAPP_NUMBER_E164 = '+91-9346316627';
export const WHATSAPP_BASE_URL = 'https://wa.me/919346316627';
export const WHATSAPP_URL =
  "https://wa.me/919346316627?text=Hi%20WTFearB%2C%20I%20have%20a%20what%20if%20I'd%20like%20to%20talk%20about%3A%20";
export const LINKEDIN_URL = 'https://www.linkedin.com/company/wtfearb/';
export const X_URL = 'https://x.com/wtfearb';

// One booking link for every "book a call" button and link on the site.
// Override per environment with NEXT_PUBLIC_BOOKING_URL if the calendar ever moves.
export const BOOKING_URL = (
  process.env.NEXT_PUBLIC_BOOKING_URL || 'https://calendly.com/wtfearb/30min'
).replace(/\/$/, '');
export const BOOKING_LABEL = 'Book a 30-minute call';

/** Booking link with the visitor's details filled in on the Calendly page. */
export function bookingUrlFor(details: { email?: string; name?: string } = {}): string {
  const url = new URL(BOOKING_URL);
  if (details.email) url.searchParams.set('email', details.email);
  if (details.name) url.searchParams.set('name', details.name);
  return url.toString();
}

/**
 * IndexNow key (https://www.indexnow.org). Public by design: it is served at
 * /<key>.txt so search engines (Bing, Yandex and others) can check that pings
 * about changed pages really come from this site. Not a secret.
 */
export const INDEXNOW_KEY = '788c4ba904cfb87d8384fdce994d724e';

/** Public Search Console token for https://www.wtfearb.com/ (the HTML file in public/ also verifies). */
export const GOOGLE_SITE_VERIFICATION = 'gDGFD42smUSx-2YJxVrpgdqu7BB38UCBjq84eUH34Lo';

/** Public Bing Webmaster Tools token for https://www.wtfearb.com/ (msvalidate.01 meta tag). */
export const BING_SITE_VERIFICATION = '26CA4AD4982CC3957061CDF94A8E9371';
