import { party } from '../data/party';
import { createOverlay, type Overlay } from './dialog';

let overlay: Overlay | null = null;

/** The owner's Hobbypedia page, full size, with a real sign-up link above it. */
export function openWikiPage(): void {
  overlay ??= build();
  overlay.open();
}

function build(): Overlay {
  const o = createOverlay({ id: 'wiki', title: 'Hobbypedia: Hobby Party', className: 'wiki' });
  o.body.innerHTML = `
    <div class="party-facts">
      <p><strong>${party.date}</strong> · ${party.time}<br />${party.place}</p>
      <p>${party.bring} New this year: <strong>${party.newSauce}</strong>.</p>
      <a class="cta" href="${party.signUpUrl}" target="_blank" rel="noopener">Sign up for the potluck</a>
    </div>
    <figure class="wiki-shot">
      <img src="./sauce-assets/hobbypedia-screen.webp" width="1714" height="1288" decoding="async"
        alt="Hobbypedia article: Hobby Party, the annual Hobby Hot Sauce release party and potluck. December 12, 2026 at Hobby HQ, Glen Arm, Maryland. Guests arrive at 1 PM with a dish; the new sauce is Tube Man. Includes a QR code for the sign-up spreadsheet." />
      <figcaption>Pinch to zoom. The QR code goes to the same sign-up sheet.</figcaption>
    </figure>`;
  return o;
}
