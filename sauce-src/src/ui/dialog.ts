/**
 * A modal <dialog> overlay: a bottom sheet on phones, a centred card on wider screens.
 * showModal() makes the rest of the page inert (that is the focus trap); Esc closes it; a tap
 * on the backdrop closes it; focus goes back to whatever opened it.
 */
export interface Overlay {
  dialog: HTMLDialogElement;
  body: HTMLElement;
  open: () => void;
  close: () => void;
}

export function createOverlay(opts: { id: string; title: string; className?: string }): Overlay {
  const dialog = document.createElement('dialog');
  dialog.id = opts.id;
  dialog.className = `overlay ${opts.className ?? ''}`.trim();
  dialog.setAttribute('aria-labelledby', `${opts.id}-title`);
  dialog.innerHTML = `
    <div class="overlay-frame">
      <header class="overlay-header">
        <h2 id="${opts.id}-title">${opts.title}</h2>
        <button type="button" class="overlay-close" aria-label="Close">✕</button>
      </header>
      <div class="overlay-body"></div>
    </div>`;
  document.body.append(dialog);

  const body = dialog.querySelector<HTMLElement>('.overlay-body')!;
  let opener: Element | null = null;

  const close = () => dialog.close();
  dialog.querySelector('.overlay-close')!.addEventListener('click', close);
  // A click whose target is the dialog element itself landed on the backdrop.
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) close();
  });
  dialog.addEventListener('close', () => {
    if (opener instanceof HTMLElement || opener instanceof SVGElement) opener.focus();
    opener = null;
  });

  return {
    dialog,
    body,
    open: () => {
      opener = document.activeElement;
      dialog.showModal();
      body.scrollTop = 0;
    },
    close,
  };
}
