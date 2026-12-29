/**
 * One product photo per project (falcon, 2026-12-29). falcon generated most scenes, we
 * drew two; the screens in them are ours, drawn with sample names and numbers, so every page that shows one says so.
 * Regenerate with our own screens, never with invented ones.
 */
export interface ProductPhoto {
  readonly src: string;
  readonly alt: string;
  /** Its backdrop colour, shown while the picture is on its way. */
  readonly tone: string;
}

const photo = (slug: string, tone: string, scene: string): ProductPhoto => ({
  src: `/work/photos/${slug}.webp`,
  alt: `${scene} Product photo with a sample screen.`,
  tone,
});

export const PHOTO_SIZE = { width: 1600, height: 900 } as const;

export const PHOTOS: Readonly<Record<string, ProductPhoto | undefined>> = {
  'crm-funnel': photo(
    'crm-funnel',
    '#df5b2d',
    'CRM Funnel on a laptop and a phone: approvals, replies, calls and overdue money for today.'
  ),
  'bangaru-vakili': photo(
    'bangaru-vakili',
    '#d2a654',
    'An order on its way on a phone, beside a kitchen ticket printer and a parcel.'
  ),
  instaauto: photo(
    'instaauto',
    '#c34064',
    'Two phones beside a white shopping bag: a comment on a reel, then the link in the messages.'
  ),
  foodleads: photo(
    'foodleads',
    '#acc46f',
    'FoodLeads on a tablet beside a desk phone: scored buyers, best ones first.'
  ),
  infragenie: photo(
    'infragenie',
    '#5aa9e2',
    'InfraGenie on a monitor beside three stacked blocks: a plan that waits for a person to approve.'
  ),
  'career-guide': photo(
    'career-guide',
    '#4bbfae',
    'CareerGuide on a monitor beside two printed resumes: jobs scored, the best match first.'
  ),
  'dm-growth-funnel': photo(
    'dm-growth-funnel',
    '#563bab',
    'Three phones on rising steps: a chat, an offer, then a list of repeat orders.'
  ),
  'castor-chat': photo(
    'castor-chat',
    '#267b7e',
    'CastorChat on a laptop and a phone beside a headset: customer chats with drafted replies.'
  ),
  'sirius-iq': photo(
    'sirius-iq',
    '#294fc2',
    'SiriusIQ on a tablet beside a rubber stamp: a refund task waiting for a person to approve it.'
  ),
  'polaris-erp': photo(
    'polaris-erp',
    '#616d77',
    'PolarisERP on a monitor beside two ledgers: invoices that are paid, due and late.'
  ),
  'nexus-audit': photo(
    'nexus-audit',
    '#99c8dd',
    'NexusAudit on a laptop beside a magnifying glass: website scores and a list of fixes.'
  ),
  'antares-erp': photo(
    'antares-erp',
    '#8a563a',
    'AntaresERP on a tablet with a barcode scanner and boxes: a shop till with stock and a bill.'
  ),
  'altair-commerce': photo(
    'altair-commerce',
    '#e5ba99',
    'AltairCommerce on a laptop and a phone beside a parcel: an online shop and its cart.'
  ),
  'vega-docs': photo(
    'vega-docs',
    '#736f4b',
    'VegaDocs on a tablet beside a stack of paper: a question answered from page 12 of a contract.'
  ),
  'nexus-voice': photo(
    'nexus-voice',
    '#e4acae',
    'NexusVoice on a tablet and a phone beside a microphone: calls answered and passed on today.'
  ),
};

const bySrc = (src: string) => Object.values(PHOTOS).find((p) => p?.src === src);

/** The colour to show while this photo loads. */
export const toneOf = (src: string): string | undefined => bySrc(src)?.tone;

/** What the photo shows, in words. */
export const altOf = (src: string): string => bySrc(src)?.alt ?? '';
