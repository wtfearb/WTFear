import type { LegalSection } from '@/components/site/LegalPage';
/**
 * Plain-language drafts of the legal pages (REQUIREMENTS 6.9, plan Phase 1 item 3).
 * They describe only what this site actually does. Company name, address, data
 * contact, retention period and liability wording still need falcon's answers
 * (plan B2 to B4) and a lawyer's review; until then the pages state only facts
 * already public on the site, with no visible placeholders.
 */
import { STUDIO_EMAIL } from '@/lib/site-config';

export const LEGAL_UPDATED = '29 December 2026';

export const PRIVACY_SECTIONS: readonly LegalSection[] = [
  {
    heading: 'Who we are',
    paragraphs: [
      `This site is run by WTFearB (What The Fear Brains), based in Hyderabad, India. Questions about your data go to ${STUDIO_EMAIL}.`,
    ],
  },
  {
    heading: 'What we collect, and why',
    paragraphs: [
      'When you use "Discuss your what if" and press Send, we collect the email address or phone number you typed, and any topics and sentence you added, so we can reply to you by email, WhatsApp or a call. We also record the page you sent it from, your approximate city and country, and a one-way scrambled version of your IP address that helps us spot spam.',
      'When you choose WhatsApp, your message goes from your own WhatsApp app to ours. If you had also typed your email or number, we keep it so we can still reply. WhatsApp is run by Meta and its own privacy policy applies.',
      'When you book a call, the booking is handled by Calendly and its own privacy policy applies.',
      'Our hosting provider records basic technical logs, such as your IP address and browser, to keep the site running and secure.',
    ],
  },
  {
    heading: 'Analytics',
    paragraphs: [
      'We use Vercel Web Analytics and Speed Insights to count page views and measure speed. They do not use cookies and do not identify you.',
      'With your permission only, our own visitor tracker records the pages you view, how far you scroll, the buttons you click, your device type and your approximate city and country. It keeps a random session id in your browser and stores a one-way scrambled version of your IP address, never the address itself. When this tracker runs, our server sends your IP address to IPinfo, a location lookup service, to work out your approximate city, country and network (for example your internet provider or company). We keep only IPinfo’s answer, never the address itself. You can change your choice at any time by clearing this site\u2019s data in your browser.',
    ],
  },
  {
    heading: 'Where your data is kept',
    paragraphs: [
      'Messages and visit records are stored in our database (Neon, a hosted PostgreSQL service). Emails are sent through our email provider (Resend, with SMTP as a fallback). The site is hosted on Vercel. IPinfo looks up the location of IP addresses sent by our visitor tracker. These providers may process data outside India.',
      'We do not sell your data and we do not share it for advertising.',
    ],
  },
  {
    heading: 'How long we keep it',
    paragraphs: [
      'Visit records from our own visitor tracker are deleted automatically after 10 days. We keep your message only as long as we need it to reply to you and to follow up on your project. You can ask us to delete yours at any time.',
    ],
  },
  {
    heading: 'Your rights',
    paragraphs: [
      'Under India\u2019s Digital Personal Data Protection Act, 2023, you can ask to see the personal data we hold about you, correct it, have it erased, or withdraw your consent. You can also raise a complaint with us first, and then with the Data Protection Board of India.',
      `To make a request, write to ${STUDIO_EMAIL}. We will reply as soon as we can.`,
    ],
  },
  {
    heading: 'Changes',
    paragraphs: ['If we change this policy we will update the date at the top of this page.'],
  },
];

export const TERMS_SECTIONS: readonly LegalSection[] = [
  {
    heading: 'About these terms',
    paragraphs: [
      'These terms cover your use of www.wtfearb.com, run by WTFearB (What The Fear Brains), Hyderabad, India. Project work is covered by a separate written agreement signed before work starts.',
    ],
  },
  {
    heading: 'Using this site',
    paragraphs: [
      'You may browse the site and contact us. Please do not try to break, overload or misuse it, or send us anything unlawful.',
      'The information on this site is general. It is not a quote or an offer; scope and prices are agreed in writing.',
    ],
  },
  {
    heading: 'Projects and demos',
    paragraphs: [
      'Projects under Business and Tech are made by WTFearB. Tools under Open source are open-source software that we set up and adapt, each under its own licence. Demos may change or go offline at any time and are provided as they are.',
    ],
  },
  {
    heading: 'Content and trademarks',
    paragraphs: [
      'The WTFearB name, logo and the content of this site belong to WTFearB unless stated otherwise. Client names and screenshots appear with the client\u2019s permission.',
    ],
  },
  {
    heading: 'Law and contact',
    paragraphs: [
      'These terms are governed by the laws of India.',
      `Questions about these terms: ${STUDIO_EMAIL}.`,
    ],
  },
];

export const COOKIE_SECTIONS: readonly LegalSection[] = [
  {
    heading: 'The short version',
    paragraphs: [
      'This site does not use advertising cookies. It stores a small number of items in your browser, and only one of them is optional.',
    ],
  },
  {
    heading: 'Always on (needed for the site to work)',
    paragraphs: [
      'wtfearb_consent: remembers your choice on the cookie banner, so we do not ask again.',
      'Vercel Web Analytics and Speed Insights: count visits and measure speed without cookies or identifiers.',
    ],
  },
  {
    heading: 'Only if you choose "Allow analytics"',
    paragraphs: [
      'wtfearb_sid, wtfearb_entry_path and wtfearb_attribution: a random session id, the first page you opened and any campaign tags in the link you followed. They let our own visitor tracker see which pages help visitors.',
    ],
  },
  {
    heading: 'Changing your choice',
    paragraphs: [
      'Clear this site\u2019s data in your browser settings and the banner will ask again. More detail is in our Privacy Policy.',
    ],
  },
];
