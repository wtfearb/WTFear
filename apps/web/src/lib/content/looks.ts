/**
 * Every project has its own colours and its own moving picture (falcon, 2026-12-28), so no two look
 * alike. The loops are drawn by us with sample data; each has a still for reduced motion.
 */
export type LookId = 'crm' | 'orders' | 'comments' | 'leads' | 'funnel' | 'infra' | 'career';

export interface Look {
  /** Darkest colour: frames, buttons and the story's opening sheet. */
  readonly deep: string;
  /** The project's own colour, and the text that stays readable on it. */
  readonly main: string;
  readonly on: string;
  /** The same colour, strong enough for lines and icons on white. */
  readonly pop: string;
  /** Card background. */
  readonly soft: string;
  readonly alt: string;
  /** Its product photo, for the small cards. */
  readonly photo: string;
}

export const LOOKS: Readonly<Record<LookId, Look>> = {
  crm: {
    photo: '/work/photos/crm-funnel.webp',
    deep: '#17120f',
    main: '#ff4d1c',
    on: '#17120f',
    pop: '#c42e16',
    soft: '#fff0ea',
    alt: 'A deal is dragged from Proposal to Signed. AI drafts the invoice, a person approves it, and the deal lands in Paid. Sample data.',
  },
  orders: {
    photo: '/work/photos/bangaru-vakili.webp',
    deep: '#2b1b0d',
    main: '#e9b949',
    on: '#2b1b0d',
    pop: '#94660a',
    soft: '#fbf1de',
    alt: 'An order is placed on a phone, the kitchen ticket prints, the rider leaves, and the customer code marks it delivered. Sample data.',
  },
  comments: {
    photo: '/work/photos/instaauto.webp',
    deep: '#3a0420',
    main: '#c9185f',
    on: '#ffffff',
    pop: '#c9185f',
    soft: '#ffe9f0',
    alt: 'Someone comments LINK on a reel. A message with the link lands in their inbox, and they buy there. Sample data.',
  },
  leads: {
    photo: '/work/photos/foodleads.webp',
    deep: '#0b2f21',
    main: '#cdf56a',
    on: '#0b2f21',
    pop: '#1c7a4f',
    soft: '#eaf5dc',
    alt: 'A list of leads is scanned and scored. The best three rise to the top, ready to call. Sample data.',
  },
  funnel: {
    photo: '/work/photos/dm-growth-funnel.webp',
    deep: '#22085f',
    main: '#6a35f0',
    on: '#ffffff',
    pop: '#6a35f0',
    soft: '#eee8ff',
    alt: 'Questions from Instagram, WhatsApp and Messenger fall into one funnel and come out as orders. One buyer comes back again. Sample data.',
  },
  infra: {
    photo: '/work/photos/infragenie.webp',
    deep: '#06263f',
    main: '#3db2ff',
    on: '#06263f',
    pop: '#0b6fb3',
    soft: '#e4f2fd',
    alt: 'Someone types a request. The Planner and Security agents finish, a person presses Approve, and the Executor builds it. Sample data.',
  },
  career: {
    photo: '/work/photos/career-guide.webp',
    deep: '#07302e',
    main: '#35d0ba',
    on: '#07302e',
    pop: '#0d7a6c',
    soft: '#dff6f1',
    alt: 'Agents read a profile, collect jobs, score them and put the best match on top with a resume ready. Sample data.',
  },
};

export const loopOf = (id: LookId): string => `/work/motion/${id}.avif`;
/** The same animation at 720 px, for phones. */
export const phoneLoopOf = (id: LookId): string => `/work/motion/${id}-phone.avif`;
export const stillOf = (id: LookId): string => `/work/motion/${id}-still.webp`;
