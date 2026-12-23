import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** All scroll animation. Nothing here runs for people who ask for reduced motion. */
export function startMotion() {
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const all = (selector: string, root: ParentNode = document) =>
      gsap.utils.toArray<HTMLElement>(root.querySelectorAll(selector));
    const wide = window.innerWidth > 860;

    // Page intro: hero lines rise in one after another
    gsap.fromTo('[data-intro]', { y: 32, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' });

    // Content rises in as it enters. Items in a group follow each other.
    const reveal = (items: HTMLElement[], trigger: Element) =>
      gsap.fromTo(items, { y: 48, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out', clearProps: 'transform',
        scrollTrigger: { trigger, start: 'top 88%' },
      });
    all('[data-reveal-group]').forEach((group) => reveal(all('[data-reveal]', group), group));
    all('[data-reveal]').filter((el) => !el.closest('[data-reveal-group]')).forEach((el) => reveal([el], el));

    // Big statement: words fill in as you scroll past
    all('[data-words]').forEach((el) => {
      gsap.fromTo(all('span', el), { opacity: 0.12 }, {
        opacity: 1, stagger: 0.1, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 55%', scrub: 0.5 },
      });
    });

    // Photo strips drift sideways with the page
    all('[data-drift]').forEach((el) => {
      const distance = Number(el.dataset.drift) * (wide ? 1 : 0.4);
      gsap.fromTo(el, { x: distance }, {
        x: -distance, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
      });
    });

    // Leaf borders slide by one repeat of the pattern
    all('[data-pattern]').forEach((el, i) => {
      gsap.fromTo(el, { backgroundPositionX: 0 }, {
        backgroundPositionX: i % 2 ? 158.2975 : -158.2975, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
      });
    });

    // Photos move slightly slower than their frame
    all('[data-parallax]').forEach((img) => {
      gsap.fromTo(img, { yPercent: -4, scale: 1.1 }, {
        yPercent: 4, ease: 'none',
        scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });

    // Corner squares pop on when a frame arrives
    all('[data-frame]').forEach((frame) => {
      gsap.from(all(':scope > i', frame), {
        scale: 0, duration: 0.45, delay: 0.25, stagger: 0.07, ease: 'back.out(2.5)',
        scrollTrigger: { trigger: frame, start: 'top 85%' },
      });
    });

    // Fundraising bar grows and the total counts up
    all('[data-progress]').forEach((el) => {
      const total = el.querySelector<HTMLElement>('[data-count]')!;
      const final = Number(total.dataset.count);
      const count = { value: 0 };
      total.textContent = '₦0';
      gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%' } })
        .from(el.querySelector('[data-fill]'), { width: 0, minWidth: 0, duration: 1.4, ease: 'power2.out' })
        .to(count, {
          value: final, duration: 1.4, ease: 'power2.out',
          onUpdate: () => { total.textContent = `₦${Math.round(count.value).toLocaleString('en-NG')}`; },
        }, 0);
    });

    // Photo stacks (About hero, gallery drawing) fan out from the middle
    all('[data-fan]').forEach((fan) => {
      const [left, middle, right] = ['left', 'middle', 'right'].map((side) => fan.querySelector(`[data-side=${side}]`));
      const shift = (Number(fan.dataset.fan) || 0) * (wide ? 1 : 0.35);
      gsap.timeline({ scrollTrigger: { trigger: fan, start: 'top 88%' }, defaults: { duration: 1.1, ease: 'back.out(1.3)' } })
        .from(middle, { y: 60, opacity: 0, duration: 0.7, ease: 'power3.out' })
        .from(left, { x: shift, rotation: 0, opacity: 0, transformOrigin: '50% 100%' }, 0.25)
        .from(right, { x: -shift, rotation: 0, opacity: 0, transformOrigin: '50% 100%' }, 0.25);
    });

    // Positions depend on image and font sizes, so measure again once they are in
    window.addEventListener('load', () => ScrollTrigger.refresh());
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  });
}
