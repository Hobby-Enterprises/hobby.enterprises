import { party } from '../data/party';
import { PLACEHOLDER, type Sauce } from '../data/sauces';
import { createOverlay, type Overlay } from './dialog';

const cards = new Map<string, Overlay>();

/** A sauce's card: bottom sheet on phones, modal on desktop. */
export function openSauceCard(sauce: Sauce): void {
  let card = cards.get(sauce.slug);
  if (!card) {
    card = build(sauce);
    cards.set(sauce.slug, card);
  }
  card.open();
}

function build(sauce: Sauce): Overlay {
  const o = createOverlay({ id: `sauce-${sauce.slug}`, title: sauce.name, className: 'sauce' });
  o.dialog.style.setProperty('--sauce', sauce.color);
  const missing = (v: string | null) =>
    !v || v === PLACEHOLDER ? `<span class="placeholder">${PLACEHOLDER}</span>` : v;

  o.body.innerHTML = `
    <div class="sauce-card${sauce.label ? ' has-label' : ''}">
      <div class="sauce-art">
        ${
          sauce.label
            ? `<img src="./sauce-assets/labels/${sauce.label}" alt="The ${sauce.name} label" width="900" height="675" />`
            : `<svg viewBox="-12 -26 24 52" width="72" height="156" aria-hidden="true">${bottleMarkup(sauce)}</svg>`
        }
      </div>
      <div class="sauce-info">
        <p class="sauce-desc">${missing(sauce.description)}</p>
        <dl>
          <dt>Heat</dt><dd>${missing(sauce.heat)}</dd>
          <dt>Sizes</dt><dd>${sauce.sizes.join(', ')}</dd>
        </dl>
        <p class="sauce-get">Get some at the Hobby Party, ${party.date.replace(/^\w+, /, '')}.</p>
      </div>
    </div>`;
  return o;
}

/** A Hobby bottle drawn centred on (0, 0), upright, 44 units tall. Shared with the scene. */
export function bottleMarkup(sauce: Sauce): string {
  return `
    <rect class="bottle-cap" x="-3.6" y="-22" width="7.2" height="6.5" rx="1.2" fill="${sauce.cap}"/>
    <rect x="-3" y="-16" width="6" height="7" fill="${sauce.color}"/>
    <path d="M-3 -10 C -3 -7 -7.5 -6 -7.5 -2 V 20 Q -7.5 22 -5.5 22 H 5.5 Q 7.5 22 7.5 20 V -2 C 7.5 -6 3 -7 3 -10 Z" fill="${sauce.color}"/>
    ${
      sauce.label
        ? `<rect x="-6.6" y="0.5" width="13.2" height="19" rx="0.8" fill="#fff"/>
    <image href="./sauce-assets/labels/${sauce.slug}-front.webp" x="-6.2" y="0.9" width="12.4" height="18.2" preserveAspectRatio="xMidYMid meet"/>`
        : `<rect x="-6.2" y="1.5" width="12.4" height="12.5" rx="1" fill="#f5ecd6"/>
    <text x="0" y="9.6" text-anchor="middle" font-size="${sauce.short.length > 3 ? 4.4 : 5.4}" font-weight="700" font-family="Georgia, serif" fill="${sauce.color}">${sauce.short}</text>`
    }
    <rect x="-5.6" y="-3" width="1.4" height="22" rx="0.7" fill="#fff" opacity="0.28"/>`;
}
