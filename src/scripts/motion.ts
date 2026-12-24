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

    // Typewriter: the line is typed out behind a caret. Screen readers get the whole sentence.
    all('[data-type]').forEach((el) => {
      const text = el.textContent!.trim();
      el.innerHTML = '<span class="sr-only"></span><span aria-hidden="true"><span></span><i class="caret"></i><span style="visibility:hidden"></span></span>';
      const [whole, , typed, rest] = el.querySelectorAll('span');
      whole.textContent = text;
      rest.textContent = text;
      const caret = el.querySelector('.caret');
      const progress = { letters: 0 };
      gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%' } })
        .set(caret, { opacity: 1 })
        .to(progress, {
          letters: text.length, duration: text.length * 0.04, ease: 'none',
          onUpdate: () => {
            const count = Math.round(progress.letters);
            typed.textContent = text.slice(0, count);
            rest.textContent = text.slice(count);
          },
        }, 0.3)
        .to(caret, { opacity: 0, duration: 0.01, repeat: 5, yoyo: true, repeatDelay: 0.4 })
        .set(caret, { opacity: 0 });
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

    // Call to action: the pointer presses the card, then the amount and ring count up
    all('[data-cta]').forEach((el) => {
      const card = el.querySelector<HTMLElement>('[data-cta-card]')!;
      const pointer = el.querySelector('[data-cta-pointer]');
      const ring = el.querySelector('[data-cta-ring]');
      const percent = el.querySelector('[data-cta-percent]')!;
      const amount = el.querySelector<HTMLElement>('[data-cta-amount]')!;
      const goal = Number(amount.dataset.ctaAmount);
      const count = { part: 0 };
      const draw = () => {
        amount.textContent = `₦${Math.round(goal * count.part).toLocaleString('en-NG')}`;
        percent.textContent = `${Math.round(count.part * 100)}%`;
        gsap.set(ring, { attr: { 'stroke-dasharray': `${count.part * 100} 100` }, opacity: count.part ? 1 : 0 });
      };
      draw();

      const press = gsap.timeline({ paused: true })
        .fromTo(pointer, { x: 90, y: 90 }, { x: 0, y: 0, duration: 0.7, ease: 'power3.out' })
        .to(pointer, { scale: 0.82, duration: 0.12, yoyo: true, repeat: 1, transformOrigin: '30% 10%' })
        .to(card, { scale: 0.97, duration: 0.12, yoyo: true, repeat: 1 }, '<')
        .fromTo(count, { part: 0 }, { part: 1, duration: 2.2, ease: 'power2.out', onUpdate: draw }, '<0.12');

      ScrollTrigger.create({ trigger: card, start: 'top 75%', once: true, onEnter: () => press.play() });
      card.addEventListener('click', () => press.restart());
    });

    // Thank-you screen: confetti bursts from the thumbs-up, then sways and settles
    all('[data-confetti]').forEach((el) => {
      const pieces = all(':scope > g', el);
      const [x, y] = [425, 170];
      gsap.timeline({ delay: 0.35 })
        .from('[data-thumb]', { scale: 0, rotation: -35, duration: 0.7, ease: 'back.out(2)' }, 0)
        .from(pieces, {
          x: (i) => x - Number(pieces[i].dataset.x), y: (i) => y - Number(pieces[i].dataset.y),
          scale: 0, rotation: () => gsap.utils.random(-540, 540), transformOrigin: '50% 50%',
          duration: () => gsap.utils.random(0.9, 1.6), ease: 'expo.out',
        }, 0.3)
        .to(pieces, {
          y: () => `+=${gsap.utils.random(10, 26)}`, rotation: () => `+=${gsap.utils.random(-70, 70)}`,
          duration: 1.1, ease: 'sine.inOut', repeat: 3, yoyo: true, stagger: { amount: 0.4, from: 'random' },
        }, 1.4);
    });

    // Positions depend on image and font sizes, so measure again once they are in
    window.addEventListener('load', () => ScrollTrigger.refresh());
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  });
}
