import { startCarousels } from './carousel';
import { startMotion } from './motion';
import { startShare } from './share';
import { startSteps } from './steps';

declare global {
  interface Window { raiReady?: boolean }
}

/* Toast */
const toast = document.querySelector<HTMLElement>('[data-toast]')!;
let hideToast: number;
function say(message: string) {
  // An open window covers the page, so the message has to sit inside it to be seen
  (document.querySelector('dialog[open]') ?? document.body).append(toast);
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(hideToast);
  hideToast = window.setTimeout(() => toast.classList.remove('show'), 3200);
}

/* Buttons whose destination does not exist yet */
document.querySelectorAll<HTMLElement>('[data-soon]').forEach((el) =>
  el.addEventListener('click', () => say(el.dataset.soon || 'Coming soon.')),
);

/* Copy buttons */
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
  const text = label.textContent;
  let reset: number;
  el.addEventListener('click', async () => {
    if (!(await copy(el.dataset.copy!, el.dataset.copyDone ?? 'Copied.'))) return;
    label.textContent = 'Copied';
    el.classList.add('copied');
    clearTimeout(reset);
    reset = window.setTimeout(() => {
      label.textContent = text;
      el.classList.remove('copied');
    }, 2500);
  });
});

/* Mobile menu */
const menu = document.querySelector<HTMLDialogElement>('[data-menu]');
document.querySelector('[data-menu-open]')?.addEventListener('click', () => menu?.showModal());
document.querySelector('[data-menu-close]')?.addEventListener('click', () => menu?.close());
menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => menu.close()));

startShare();
startCarousels();
startSteps();
startMotion();
window.raiReady = true;
