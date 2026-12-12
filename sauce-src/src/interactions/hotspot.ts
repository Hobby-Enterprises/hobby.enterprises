const SVG_NS = 'http://www.w3.org/2000/svg';
const MIN_HIT_PX = 44;

let firstInteractionDone = false;
const firstInteractionListeners: Array<() => void> = [];

/** Runs once, on the visitor's first tap/click/keypress on any hotspot. */
export function onFirstInteraction(fn: () => void): void {
  firstInteractionListeners.push(fn);
}

/**
 * Turns an SVG group into an accessible button: focusable, labelled, works with
 * click, tap, Enter and Space. Adds an invisible hit rectangle covering the group (padded so it
 * is at least 44x44 CSS px on screen) that doubles as the keyboard focus ring.
 */
export function makeHotspot(
  el: SVGGElement,
  label: string,
  onActivate: () => void,
  opts: { opensDialog?: boolean } = {},
): void {
  el.setAttribute('role', 'button');
  el.setAttribute('tabindex', '0');
  el.setAttribute('aria-label', label);
  if (opts.opensDialog) el.setAttribute('aria-haspopup', 'dialog');
  el.classList.add('hotspot');

  const box = el.getBBox();
  const scale = screenScale(el);
  const minUnits = MIN_HIT_PX / scale;
  const padX = Math.max(4, (minUnits - box.width) / 2);
  const padY = Math.max(4, (minUnits - box.height) / 2);
  const hit = document.createElementNS(SVG_NS, 'rect');
  hit.setAttribute('class', 'hit');
  hit.setAttribute('x', String(box.x - padX));
  hit.setAttribute('y', String(box.y - padY));
  hit.setAttribute('width', String(box.width + padX * 2));
  hit.setAttribute('height', String(box.height + padY * 2));
  hit.setAttribute('rx', '6');
  el.append(hit);

  const activate = () => {
    if (el.getAttribute('aria-disabled') === 'true') return;
    if (!firstInteractionDone) {
      firstInteractionDone = true;
      firstInteractionListeners.forEach((fn) => fn());
    }
    onActivate();
  };
  el.addEventListener('click', activate);
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      activate();
    }
  });
}

/** CSS px per SVG user unit for this element, right now. */
function screenScale(el: SVGGraphicsElement): number {
  const m = el.getScreenCTM();
  return m ? Math.hypot(m.a, m.b) : 1;
}

/** Hides a hotspot from pointer, keyboard and screen readers, or brings it back. */
export function setHotspotHidden(el: SVGGElement, hidden: boolean): void {
  el.classList.toggle('is-gone', hidden);
  el.setAttribute('tabindex', hidden ? '-1' : '0');
  el.setAttribute('aria-hidden', String(hidden));
  el.setAttribute('aria-disabled', String(hidden));
}
