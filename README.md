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
links, campaign figures and FAQs. Check every figure before launch.

- Add the WhatsApp number. Its buttons say "coming soon" while it is empty.
- Set `SITE_URL` when building, for example `SITE_URL=https://example.org npm run build`. Shared links then show the flyer as their picture.
- The share caption is `share.caption` in the same file. The flyer is `public/ramadan-food-bank-flyer.jpg`.

## Animation

- [`src/scripts/motion.ts`](src/scripts/motion.ts): scroll animation, typewriter line, call to action count and confetti (GSAP).
- [`src/scripts/carousel.ts`](src/scripts/carousel.ts): the Home and About carousels. Set the pace with `data-speed` (pixels a second).
- [`src/scripts/steps.ts`](src/scripts/steps.ts): the ring countdown in "Giving is simple here".

Visitors who ask their device for reduced motion get the finished state, with no autoplay.
