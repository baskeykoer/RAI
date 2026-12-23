# RAI website

Website for Rawdatul Akhawat Initiative, built with [Astro](https://astro.build) from the Figma design.

## Pages

| Page | Path |
| --- | --- |
| Home | `/` |
| Donate details (Ramadan Food Bank) | `/ramadan-food-bank/` |
| Donate flow | `/donate/`, then `/donate/thank-you/` |
| About | `/about/` |
| Our Work | `/our-work/` |
| Get Involved | `/get-involved/` |

## Run it

You need Node 22.12 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # type check, then write the site to dist/
```

The build is plain static files, so any static host works. If the site will live on a sub-path,
set `BASE_PATH`, for example `BASE_PATH=/RAI npm run build`.

## Before launch

Edit [`src/data/site.ts`](src/data/site.ts). It holds the bank details, WhatsApp number, social
links, campaign figures and FAQs. They are placeholders for now.

- Set `bank.confirmed` to `true` once the bank details are checked. This removes the "do not transfer yet" notice.
- Add the WhatsApp number and social links. Their buttons say "coming soon" while they are empty.
- The coloured boxes on About and Our Work accept a photo: add `image` and `alt` in that page's list.

## Animation

Scroll animation lives in [`src/scripts/motion.ts`](src/scripts/motion.ts) (GSAP ScrollTrigger).
It is switched off for visitors who ask their device for reduced motion.
