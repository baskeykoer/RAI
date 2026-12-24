/**
 * "Giving is simple" steps. One step is active at a time: a ring runs around its number,
 * the others fade back, and the matching screen shows beside them. Pressing a step jumps to it.
 */
const SECONDS = 5;

export function startSteps() {
  const section = document.querySelector<HTMLElement>('[data-steps]');
  if (!section) return;
  const steps = [...section.querySelectorAll<HTMLElement>('[data-step]')];
  const screens = [...section.querySelectorAll<HTMLElement>('[data-screen]')];
  const list = steps[0].closest('ol')!;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let ring: Animation | undefined;
  let running = false;
  const update = () => { if (ring) running ? ring.play() : ring.pause(); };

  const show = (index: number) => {
    ring?.cancel();
    steps.forEach((step, i) => {
      if (i === index) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
    });
    screens.forEach((screen, i) => screen.classList.toggle('on', i === index));
    if (still) return;
    ring = steps[index].querySelector('[data-ring]')!.animate(
      [{ strokeDashoffset: 100 }, { strokeDashoffset: 0 }],
      { duration: SECONDS * 1000, fill: 'forwards' },
    );
    ring.onfinish = () => show((index + 1) % steps.length);
    update();
  };

  steps.forEach((step, i) => step.addEventListener('click', () => show(i)));
  if (!still) section.classList.add('playing');
  show(0);

  // The countdown waits while the section is off screen, or while someone points at or tabs into a step
  let visible = false;
  let held = false;
  const set = () => { running = visible && !held; update(); };
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; set(); }, { threshold: 0.3 }).observe(section);
  if (matchMedia('(hover: hover)').matches) {
    list.addEventListener('mouseenter', () => { held = true; set(); });
    list.addEventListener('mouseleave', () => { held = false; set(); });
  }
  list.addEventListener('focusin', () => { held = list.querySelector(':focus-visible') !== null; set(); });
  list.addEventListener('focusout', () => { held = false; set(); });
}
