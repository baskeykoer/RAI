/**
 * Everything RAI is likely to change lives in this file:
 * links, bank details, campaign figures and dates.
 *
 * All figures, dates and bank details below are PLACEHOLDERS from the design.
 */

export const site = {
  name: 'Rawdatul Akhawat Initiative',
  description:
    'A Deen-centred sisterhood creating a safe space for sisters to learn, grow together, strengthen their relationship with Allah and serve with purpose.',
  /** International format, digits only, e.g. "2348012345678". Buttons say "coming soon" while empty. */
  whatsapp: '',
  /** Full profile links. Icons say "coming soon" while empty. */
  social: { x: '', instagram: '', facebook: '', tiktok: '' },
};

export const bank = {
  /** Set to true once RAI has checked every line below. It removes the "sample details" warning. */
  confirmed: false,
  bankName: 'Jaiz Bank',
  accountName: 'To be confirmed by RAI',
  accountNumber: '0123456789',
  currency: 'Nigerian Naira (NGN)',
};

export const campaign = {
  title: 'RAI Ramadan Food Bank',
  fullTitle: 'RAI Ramadan Food Bank 1448',
  summary:
    'Food packs of rice, oil, dates and essentials for families who need support during the month of fasting.',
  raised: 113_000,
  goal: 9_000_000,
  updated: '10 December 2026',
  donors: 12,
  daysLeft: 65,
  target: '₦10,000,000',
  targetNote: 'Enough to prepare food packs for 300 families during Ramadan.',
  period: '1 Feb – 30 Mar 2027',
};

export const faqs = Array.from({ length: 5 }, () => ({
  question: 'Will I get a receipt for my transfer?',
  answer:
    'Your bank app gives you a record of the transfer. If you would like the team to confirm it reached RAI, message us on WhatsApp with the date and amount.',
}));

export const naira = (amount: number) => `₦${amount.toLocaleString('en-NG')}`;

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const link = (path: string) => `${base}${path}`;

export const routes = {
  home: link('/'),
  about: link('/about/'),
  work: link('/our-work/'),
  updates: link('/#updates'),
  involved: link('/get-involved/'),
  campaign: link('/ramadan-food-bank/'),
  donate: link('/donate/'),
  thanks: link('/donate/thank-you/'),
};

export const whatsappLink = (message: string) =>
  site.whatsapp && `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
