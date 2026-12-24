/**
 * Everything RAI is likely to change lives in this file:
 * links, bank details, campaign figures and dates.
 *
 * The bank details are confirmed by RAI. The campaign figures and dates come from the design,
 * so check them before launch.
 */

export const site = {
  /** Shown first in the browser tab and under a saved home screen icon. */
  tabName: 'RAI-2027',
  name: 'Rawdatul Akhawat Initiative',
  description:
    'A Deen-centred sisterhood creating a safe space for sisters to learn, grow together, strengthen their relationship with Allah and serve with purpose.',
  /** International format, digits only, e.g. "2348012345678". Buttons say "coming soon" while empty. */
  whatsapp: '',
  /** Full profile links. Icons say "coming soon" while empty. */
  social: {
    x: 'https://x.com/rawdatulakhawat',
    instagram: 'https://www.instagram.com/rawdatul_ahkwat',
    tiktok: 'https://www.tiktok.com/@rawdatul_ahkwat',
  },
};

export const bank = {
  /** RAI confirmed these on 24 December 2026. Setting this to false brings back the "do not transfer yet" notice. */
  confirmed: true,
  bankName: 'Jaiz Bank',
  accountName: 'Akintola Mubshiroh Olanike',
  accountNumber: '0017365749',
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
};

/** What people post when they share the campaign. The flyer goes with it. */
export const share = {
  flyer: '/ramadan-food-bank-flyer.jpg',
  caption: `Ramadan is a time of worship, reflection, generosity and community. But for some households, preparing for the blessed month comes with the worry of how to provide even the most basic food items.

This year, Rawdatul Akhawat Initiative (RAI) is taking a step towards easing that burden.

Through the RAI Ramadan Food Bank Project 1.0, we hope to provide essential food packages to 300 households in rural communities, supporting widows, widowers, orphans and struggling families.

Our goal is simple: to help 300 households begin Ramadan with a little more ease and one less worry.

We invite you to be part of this effort. Every contribution brings us closer to another household.

Help us reach 300 households. Donate today.

Jaiz Bank | Mubshiroh Akintola | 0017365749

Join the RAI Publicity Team: https://bit.ly/4zYHQ6D

May Allah accept every sincere contribution and make it a source of lasting good. Ameen.

#RAI #AGoodStartToRamadan #RamadanFoodBank2027 #feed300households #fypage`,
  /** X allows 280 characters, so it gets a shorter version of the caption. */
  short: `Our goal is simple: to help 300 households begin Ramadan with a little more ease and one less worry.

Help us reach 300 households. Donate today.

Jaiz Bank | Mubshiroh Akintola | 0017365749

#RAI #RamadanFoodBank2027`,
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
  involved: link('/get-involved/'),
  campaign: link('/ramadan-food-bank/'),
  donate: link('/donate/'),
  thanks: link('/donate/thank-you/'),
};

export const whatsappLink = (message: string) =>
  site.whatsapp && `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
