import { startCarousels } from './carousel';
import { startMotion } from './motion';
import { startSteps } from './steps';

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
  let reset: number;
  el.addEventListener('click', async () => {
    if (!(await copy(el.dataset.copy!, 'Account number copied.'))) return;
    label.textContent = 'Copied';
    el.classList.add('copied');
    clearTimeout(reset);
    reset = window.setTimeout(() => {
      label.textContent = 'Copy';
      el.classList.remove('copied');
    }, 2500);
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

startCarousels();
startSteps();
startMotion();
window.raiReady = true;
