import { startMotion } from './motion';

declare global {
  interface Window { raiReady?: boolean }
}

/* Toast */
const toast = document.querySelector<HTMLElement>('[data-toast]')!;
let hideToast: number;
function say(message: string) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(hideToast);
  hideToast = window.setTimeout(() => toast.classList.remove('show'), 3200);
}

/* Buttons whose destination does not exist yet */
document.querySelectorAll<HTMLElement>('[data-soon]').forEach((el) =>
  el.addEventListener('click', () => say(el.dataset.soon || 'Coming soon.')),
);

/* Copy and share */
async function copy(text: string, done: string) {
  try {
    await navigator.clipboard.writeText(text);
    say(done);
    return true;
  } catch {
    say(`Your browser blocked copying. Copy this instead: ${text}`);
    return false;
  }
}

document.querySelectorAll<HTMLElement>('[data-copy]').forEach((el) => {
  const label = el.querySelector('span')!;
  el.addEventListener('click', async () => {
    if (!(await copy(el.dataset.copy!, 'Account number copied.'))) return;
    label.textContent = 'Copied';
    setTimeout(() => (label.textContent = 'Copy'), 2000);
  });
});

document.querySelectorAll<HTMLElement>('[data-share]').forEach((el) =>
  el.addEventListener('click', async () => {
    const page = { title: document.title, text: el.dataset.share, url: location.href };
    if (navigator.share) {
      try {
        await navigator.share(page);
        return;
      } catch (error) {
        if ((error as Error).name === 'AbortError') return;
      }
    }
    copy(location.href, 'Campaign link copied.');
  }),
);

/* Mobile menu */
const menu = document.querySelector<HTMLDialogElement>('[data-menu]');
document.querySelector('[data-menu-open]')?.addEventListener('click', () => menu?.showModal());
document.querySelector('[data-menu-close]')?.addEventListener('click', () => menu?.close());
menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => menu.close()));

/* Swipeable strips open centred, as in the design */
document.querySelectorAll<HTMLElement>('.strip').forEach((strip) => {
  strip.scrollLeft = (strip.scrollWidth - strip.clientWidth) / 2;
});

startMotion();
window.raiReady = true;
