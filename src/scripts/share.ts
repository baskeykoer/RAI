import qrcode from 'qrcode-generator';

/**
 * Share window. Websites cannot attach a picture to another site's post, so:
 * - on phones, the device's own share sheet opens with the flyer and caption attached;
 * - on computers, the flyer downloads, the caption is copied and the chosen site opens.
 * Links also show the flyer as their preview picture (og:image in Base.astro).
 */
const compose: Record<string, (page: string, caption: string, short: string) => string> = {
  instagram: () => 'https://www.instagram.com/',
  linkedin: (page) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(page)}`,
  facebook: (page) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(page)}`,
  // The campaign link goes first, because WhatsApp previews the first link it finds
  whatsapp: (page, caption) => `https://api.whatsapp.com/send?text=${encodeURIComponent(`${page}\n\n${caption}`)}`,
  x: (page, _, short) => `https://x.com/intent/post?text=${encodeURIComponent(short)}&url=${encodeURIComponent(page)}`,
};

export function startShare() {
  const modal = document.querySelector<HTMLDialogElement>('[data-share-modal]');
  if (!modal) return;
  const find = <T extends HTMLElement>(selector: string) => modal.querySelector<T>(selector)!;
  const { caption, short, flyer } = modal.dataset as Record<string, string>;
  const page = new URL(modal.dataset.page!, location.href).href;
  const fileName = flyer.split('/').pop()!;
  const note = find('[data-share-note]');
  const qr = find('.qr');
  const qrButton = find('[data-share-qr]');

  find<HTMLInputElement>('[data-share-link]').value = page;
  find('[data-copy]').dataset.copy = page;

  // The share sheet must open straight after the tap, so the flyer is loaded when the window opens
  let file: File | undefined;
  const load = async () => {
    if (file) return;
    try {
      const response = await fetch(flyer);
      if (response.ok) file = new File([await response.blob()], fileName, { type: 'image/jpeg' });
    } catch { /* The computer route below still works without it */ }
  };

  const tell = (message: string) => {
    note.hidden = !message;
    note.textContent = message;
    if (message) note.scrollIntoView({ block: 'nearest' });
  };
  const save = (href: string, name: string) => {
    const a = document.createElement('a');
    a.href = href;
    a.download = name;
    a.click();
  };

  document.querySelectorAll('[data-share]').forEach((el) => el.addEventListener('click', () => {
    tell('');
    modal.showModal();
    load();
  }));
  find('[data-share-close]').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });

  modal.querySelectorAll<HTMLElement>('[data-share-to]').forEach((el) => el.addEventListener('click', async () => {
    const place = el.dataset.shareTo!;
    const name = el.textContent!.trim();
    const text = place === 'x' ? `${short}\n\n${page}` : caption;
    const copied = navigator.clipboard?.writeText(text).then(() => true, () => false) ?? Promise.resolve(false);

    const phone = matchMedia('(pointer: coarse)').matches;
    if (phone && file && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file], text });
        tell(await copied ? `The caption is copied too. Paste it if ${name} left it out.` : '');
        return;
      } catch (error) {
        if ((error as Error).name === 'AbortError') return;
      }
    }

    const hasCaption = await copied;
    save(flyer, fileName);
    const opened = window.open(compose[place](page, caption, short), '_blank');
    if (opened) opened.opener = null;
    const prefilled = place === 'x' || place === 'whatsapp';
    tell([
      'The flyer is in your downloads.',
      prefilled ? `Your caption is ready in ${name}. Attach the flyer and post.`
        : hasCaption ? `The caption is copied. In ${name}, attach the flyer and paste the caption.`
        : `In ${name}, attach the flyer to your post.`,
      opened ? '' : `Your browser blocked the new tab, so open ${name} yourself.`,
    ].filter(Boolean).join(' '));
  }));

  // QR code, drawn the first time it is opened
  const canvas = find<HTMLCanvasElement>('canvas');
  qrButton.addEventListener('click', () => {
    qr.hidden = !qr.hidden;
    qrButton.setAttribute('aria-expanded', String(!qr.hidden));
    if (qr.hidden) return;
    const code = qrcode(0, 'M');
    code.addData(page);
    code.make();
    const cells = code.getModuleCount();
    const [size, edge] = [12, 4];
    canvas.width = canvas.height = (cells + edge * 2) * size;
    const pen = canvas.getContext('2d')!;
    pen.fillStyle = '#fff';
    pen.fillRect(0, 0, canvas.width, canvas.height);
    pen.fillStyle = '#0c2412';
    for (let y = 0; y < cells; y++) {
      for (let x = 0; x < cells; x++) {
        if (code.isDark(y, x)) pen.fillRect((x + edge) * size, (y + edge) * size, size, size);
      }
    }
    qr.scrollIntoView({ block: 'nearest' });
  });
  find('[data-share-qr-save]').addEventListener('click', () => save(canvas.toDataURL('image/png'), 'rai-campaign-qr-code.png'));
}
