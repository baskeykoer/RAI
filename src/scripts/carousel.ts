/**
 * Endless carousels. Each `.strip` keeps moving on its own at `data-speed` pixels a second,
 * and stays a normal scroll area, so people can swipe, drag, use a trackpad or arrow keys.
 * It pauses while they do, on hover and on keyboard focus, then carries on.
 */
const RESUME_AFTER = 900;
const still = matchMedia('(prefers-reduced-motion: reduce)');

export function startCarousels() {
  document.querySelectorAll<HTMLElement>('.strip').forEach(carousel);
}

function carousel(strip: HTMLElement) {
  const list = strip.querySelector('ul')!;
  const originals = [...list.children] as HTMLElement[];
  const speed = Number(strip.dataset.speed) || 40;
  const curved = 'curve' in strip.dataset;

  // Repeat the set so there is always another card on both sides
  let loop = 0;
  const fill = () => {
    const wanted = Math.ceil(strip.clientWidth / (loop || list.scrollWidth)) + 2;
    while (list.children.length < originals.length * wanted) {
      originals.forEach((item) => {
        const copy = item.cloneNode(true) as HTMLElement;
        copy.setAttribute('aria-hidden', 'true');
        copy.querySelectorAll('img').forEach((img) => { img.alt = ''; });
        list.append(copy);
      });
    }
    loop = (list.children[originals.length] as HTMLElement).offsetLeft - originals[0].offsetLeft;
  };
  fill();

  /** Bends the row inwards, as in the design: flat in the middle, taller towards the edges. */
  const bend = () => {
    if (!curved) return;
    const middle = strip.scrollLeft + strip.clientWidth / 2;
    for (const item of list.children as HTMLCollectionOf<HTMLElement>) {
      const step = item.offsetWidth + parseFloat(getComputedStyle(list).columnGap);
      const away = (item.offsetLeft - list.offsetLeft + item.offsetWidth / 2 - middle) / step;
      if (Math.abs(away) > strip.clientWidth / step / 2 + 1) continue;
      const turn = Math.max(-1, Math.min(1, away));
      const size = 1 + 0.07 * Math.min(away * away, 4);
      // Cards further out are bigger, so move them along to keep the gaps even
      const shift = Math.sign(away) * Math.max(0, Math.min(Math.abs(away), 2) - 1) * item.offsetWidth * 0.17;
      (item.firstElementChild as HTMLElement).style.transform =
        `translateX(${shift}px) perspective(${item.offsetWidth * 2.77}px) rotateY(${-23 * turn}deg) scale(${size * (1 + 0.09 * Math.abs(turn))}, ${size})`;
    }
  };

  // Start with the middle card of the set in the centre of the screen
  const centre = originals[Math.floor(originals.length / 2)];
  let position = loop + centre.offsetLeft - list.offsetLeft - (strip.clientWidth - centre.offsetWidth) / 2;
  strip.scrollLeft = position;
  bend();

  let holding = false;
  let busyUntil = 0;
  const wait = () => { busyUntil = performance.now() + RESUME_AFTER; };

  if (matchMedia('(hover: hover)').matches) {
    strip.addEventListener('mouseenter', () => { holding = true; });
    strip.addEventListener('mouseleave', () => { holding = false; });
  }
  strip.addEventListener('wheel', (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) wait(); }, { passive: true });
  strip.addEventListener('touchstart', () => { holding = true; }, { passive: true });
  for (const end of ['touchend', 'touchcancel'] as const) {
    strip.addEventListener(end, () => { holding = false; wait(); }, { passive: true });
  }

  // Mouse drag
  strip.addEventListener('pointerdown', (down) => {
    if (down.pointerType !== 'mouse' || down.button) return;
    down.preventDefault();
    const from = strip.scrollLeft;
    strip.classList.add('dragging');
    const move = (e: PointerEvent) => { strip.scrollLeft = from + down.clientX - e.clientX; };
    const up = () => {
      strip.classList.remove('dragging');
      removeEventListener('pointermove', move);
      wait();
    };
    addEventListener('pointermove', move);
    addEventListener('pointerup', up, { once: true });
  });

  // Tell our own movement apart from the person's
  strip.addEventListener('scroll', () => {
    if (Math.abs(strip.scrollLeft - position) > 2) {
      position = strip.scrollLeft;
      wait();
      const end = strip.scrollWidth - strip.clientWidth;
      if (position < 4) strip.scrollLeft = position += loop;
      else if (position > end - 4) strip.scrollLeft = position -= loop;
    }
    bend();
  }, { passive: true });
  addEventListener('resize', () => { fill(); bend(); });

  let visible = false;
  let last = 0;
  const tick = (now: number) => {
    if (!visible || !strip.isConnected) return;
    const passed = Math.min(now - last, 50);
    last = now;
    const paused = still.matches || holding || now < busyUntil || strip.matches(':focus-visible');
    if (!paused) {
      position += (speed * passed) / 1000;
      if (position >= loop * 2) position -= loop;
      strip.scrollLeft = position;
    }
    requestAnimationFrame(tick);
  };
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !visible) {
      visible = true;
      last = performance.now();
      requestAnimationFrame(tick);
    } else if (!entry.isIntersecting) visible = false;
  }).observe(strip);
}
