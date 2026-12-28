import '../styles/base.css';
import '../styles/overlays.css';
import '../styles/shop.css';
import {
  bundles,
  everythingSoldOut,
  extras,
  freebieNote,
  instagram,
  shopSauces,
  type Bundle,
  type Extra,
  type ShopSauce,
  venmo,
} from '../data/shop';
import { sauces, type Sauce } from '../data/sauces';
import { createOverlay, type Overlay } from '../ui/dialog';
import { bottleMarkup } from '../ui/sauceCard';
import { cart, money } from './cart';

const sauceInfo = new Map(sauces.map((s) => [s.slug, s]));
const byId = new Map(shopSauces.map((s) => [s.id, s]));
const esc = (v: string) =>
  v.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const info = (s: ShopSauce): Sauce | undefined => (s.sauce ? sauceInfo.get(s.sauce) : undefined);
/** "$10–$15" when a sauce comes in more than one price, else "$7" (sizes in stock only). */
const priceRange = (s: ShopSauce) => {
  const inStock = s.sizes.filter((z) => !z.soldOut);
  const p = (inStock.length ? inStock : s.sizes).map((z) => z.price);
  const lo = Math.min(...p);
  const hi = Math.max(...p);
  return lo === hi ? money(lo) : `${money(lo)}–${money(hi)}`;
};
const isLimited = (s: ShopSauce) => s.sizes.some((z) => z.limited && !z.soldOut);
/** The biggest size still in stock (picked by default on the sauce page), or -1. */
const lastInStock = (s: ShopSauce) => s.sizes.findLastIndex((z) => !z.soldOut);
const isSoldOut = (s: ShopSauce) => s.sizes.every((z) => z.soldOut);
/** A bundle is sold out when any bottle in it is. */
const bundleSoldOut = (b: Bundle) =>
  b.items.some((it) => byId.get(it.id)!.sizes.find((z) => z.size === it.size)?.soldOut);
const priceOf = (id: string, size: string) =>
  byId.get(id)!.sizes.find((z) => z.size === size)?.price ?? 0;
/** What a bundle's bottles cost bought one by one. */
const separately = (b: Bundle) => b.items.reduce((n, it) => n + priceOf(it.id, it.size), 0);
const HURRY = 'Hurry! Limited quantities available';
const onlyLeft = (n: number) => `Only ${n} left. Get it while it’s hot!`;

const PEPPER =
  '<svg viewBox="0 0 20 20" width="1em" height="1em" aria-hidden="true"><path d="M13 4c1-2 3-3 4-2" fill="none" stroke="#2e7d32" stroke-width="2" stroke-linecap="round"/><path d="M14.5 5.5c2 2.5 0 7-4 10S2 19 2 17.5 6 15 8 12s2.5-6 4-7 2-.5 2.5.5Z" fill="currentColor"/></svg>';

/** "3 out of 5" → three red peppers, two grey. */
function heatPeppers(heat: string | null): string {
  const n = Number(heat?.match(/\d/)?.[0] ?? 0);
  if (!n) return '';
  const p = Array.from(
    { length: 5 },
    (_, i) => `<span class="${i < n ? 'on' : 'off'}">${PEPPER}</span>`,
  ).join('');
  return `<span class="heat" role="img" aria-label="Heat ${n} out of 5">${p}</span>`;
}

/** One bottle in a picture: a sauce, and the photo for the size shown. */
interface Bottle {
  s: ShopSauce;
  photo: string | null;
  size?: string;
}
const bottleOf = (s: ShopSauce, size: string) => s.sizes.find((z) => z.size === size)?.bottle;
const photoFor = (s: ShopSauce, size?: string) =>
  s.sizes.find((z) => z.size === size)?.photo ?? s.photo;
/** Every bottle a sauce comes in, big first (it stands at the back, on the left, so the small
 *  one in front doesn't hide the sauce's name on its label). */
const sauceBottles = (s: ShopSauce): Bottle[] => {
  const seen = new Set<string | null>();
  return s.sizes
    .map((z) => ({ s, photo: z.photo ?? s.photo, size: z.size }))
    .filter((b) => !seen.has(b.photo) && seen.add(b.photo))
    .reverse();
};

/** A bundle's bottles, each in the bottle for its size. */
const bundleBottles = (b: Bundle): Bottle[] =>
  b.items.map((it) => {
    const s = byId.get(it.id)!;
    return { s, photo: photoFor(s, it.size) };
  });

// Real proportions, so a big swing top stands taller and wider than a 5 oz woozy:
// [width weight, height] relative to the swing top. Photo sizes are the files' pixel sizes.
const SWING = { w: 1.3, h: 1, px: [246, 850] };
const WOOZY = { w: 1, h: 0.79, px: [282, 1060] };
const kind = (photo: string) => (photo.endsWith('-8oz') ? SWING : WOOZY);

/** Product photo(s): bottles standing in a row (3D renders and the swing-top mock-ups). */
function bottlesImg(list: Bottle[]): string {
  const photos = list.filter((b) => b.photo);
  const sumw = photos.reduce((n, b) => n + kind(b.photo!).w, 0) || 1;
  const maxh = Math.max(...photos.map((b) => kind(b.photo!).h), 0.01);
  const imgs = list
    .map(({ s, photo, size }) => {
      if (photo) {
        const k = kind(photo);
        return `<img src="./sauce-assets/bottles/${photo}.webp" alt="" width="${k.px[0]}" height="${k.px[1]}" loading="lazy" style="--w:${k.w};--h:${(k.h / maxh).toFixed(3)}"${size ? ` data-size="${size}"` : ''} />`;
      }
      return `<svg class="drawn" viewBox="-12 -23.5 24 47.5" width="282" height="1060" aria-hidden="true">${bottleMarkup(
        {
          slug: s.id,
          name: s.name,
          short: s.short ?? s.name,
          color: s.color,
          cap: s.cap,
          heat: null,
          description: '',
          sizes: [],
          label: null,
        },
      )}</svg>`;
    })
    .join('');
  // A sauce in two sizes: the big bottle behind on the left, the small one in front
  const pair = list.length === 2 && list[0]!.s === list[1]!.s ? ' is-pair' : '';
  return `<span class="bottles${pair}" style="--n:${list.length};--sumw:${sumw}">${imgs}</span>`;
}

/** The T-shirt, standing behind the bottles. */
const giftImg = (b: Bundle) =>
  !b.gift
    ? ''
    : `<span class="gift"><img src="./sauce-assets/${b.gift.photo}" alt="" width="700" height="750" loading="lazy" /></span>`;

function card(opts: {
  id: string;
  name: string;
  sub: string;
  price: string;
  art: string;
  tint: string;
  tag?: string;
  hurry?: boolean;
  /** Shown instead of a price, for a sauce that is only in a bundle. */
  bundleOnly?: string;
  /** Replaces the usual hurry line. */
  hurryText?: string;
  soldOut?: boolean;
}): HTMLLIElement {
  const li = document.createElement('li');
  // The black banner on the picture: "Sold out!" wins over a bundle's own tag
  const tag = opts.soldOut ? 'Sold out!' : opts.tag;
  li.className = opts.soldOut ? 'product is-sold-out' : 'product';
  li.style.setProperty('--tint', opts.tint);
  li.innerHTML = `
    <button type="button" class="product-open" data-id="${opts.id}">
      <span class="product-art">${opts.art}${tag ? `<span class="product-tag">${tag}</span>` : ''}</span>
      <span class="product-name">${esc(opts.name)}</span>
      <span class="product-sub">${opts.sub}</span>
      ${opts.bundleOnly ? `<span class="product-price bundle-only">${esc(opts.bundleOnly)}</span>` : `<span class="product-price">${opts.price}</span>`}
      ${!opts.soldOut && opts.hurry ? `<span class="hurry">🔥 ${opts.hurryText ?? 'Hurry! Limited quantities'}</span>` : ''}
    </button>`;
  return li;
}

// ---------- product pages (as overlays) ----------

const pages = new Map<string, Overlay>();
function openPage(id: string, build: () => Overlay): void {
  let o = pages.get(id);
  if (!o) {
    o = build();
    pages.set(id, o);
  }
  o.open();
}

function qtyPicker(max = 24): { el: HTMLElement; get: () => number; reset: () => void } {
  const el = document.createElement('div');
  el.className = 'qty';
  el.innerHTML = `<button type="button" aria-label="One fewer">−</button><output aria-live="polite">1</output><button type="button" aria-label="One more">+</button>`;
  const out = el.querySelector('output')!;
  let n = 1;
  const set = (v: number) => {
    n = Math.max(1, Math.min(max, v));
    out.textContent = String(n);
  };
  const [minus, plus] = el.querySelectorAll('button');
  minus.addEventListener('click', () => set(n - 1));
  plus.addEventListener('click', () => set(n + 1));
  return { el, get: () => n, reset: () => set(1) };
}

function addedFlash(btn: HTMLButtonElement): void {
  const was = btn.textContent;
  btn.textContent = 'Added ✓';
  btn.classList.add('is-added');
  setTimeout(() => {
    btn.textContent = was;
    btn.classList.remove('is-added');
  }, 1300);
}

const onlyIn = (b: Bundle) => `Available in the ${b.name} bundle only`;

function saucePage(s: ShopSauce): Overlay {
  const sauce = info(s);
  const only = bundles.find((b) => b.slug === s.bundleOnly);
  const title = s.name;
  const o = createOverlay({ id: `p-${s.id}`, title, className: 'product-page' });
  o.dialog.style.setProperty('--tint', s.color);
  const desc = sauce?.description ?? s.description ?? '';
  o.body.innerHTML = `
    <div class="pp">
      <div class="pp-art pp-bundle">${bottlesImg(sauceBottles(s))}</div>
      <div class="pp-info">
        ${sauce ? `<p class="pp-heat">${heatPeppers(sauce.heat)}</p>` : `<p class="pp-year">From the ${s.year} batch</p>`}
        <p>${esc(desc)}</p>
        ${isSoldOut(s) ? `<p class="sold-out sold-out-big">Sold out.${everythingSoldOut ? '' : " Check the bundles and the vault for what's left."}</p>` : only ? `<p class="hurry-big bundle-only-big">${esc(onlyIn(only))}. Not sold on its own.</p>` : isLimited(s) ? `<p class="hurry hurry-big">🔥 ${HURRY}</p>` : ''}
        <fieldset class="sizes"${only ? ' hidden' : ''}><legend>Size</legend>
          ${s.sizes
            .map(
              (z, i) =>
                `<label><input type="radio" name="size-${s.id}" value="${z.size}"${z.soldOut ? ' disabled' : i === lastInStock(s) ? ' checked' : ''} /><span>${z.size}${z.bottle ? `<small>${z.bottle}</small>` : ''}<b>${money(z.price)}</b>${z.soldOut ? '<em>Sold out</em>' : z.limited ? '<em>Limited</em>' : ''}</span></label>`,
            )
            .join('')}
        </fieldset>
        <div class="pp-buy"></div>
        ${sauce?.label ? `<details class="pp-label"><summary>Read the label</summary><img src="./sauce-assets/labels/${sauce.label}" alt="The ${esc(s.name)} label" width="900" height="675" loading="lazy" /></details>` : ''}
      </div>
    </div>`;
  const qty = qtyPicker();
  const add = document.createElement('button');
  add.type = 'button';
  add.className = 'btn-primary';
  add.textContent = 'Add to cart';
  add.addEventListener('click', () => {
    const size = o.body.querySelector<HTMLInputElement>(
      `input[name="size-${s.id}"]:checked`,
    )!.value;
    cart.add(
      { key: `${s.id}|${size}`, name: title, detail: size, price: priceOf(s.id, size) },
      qty.get(),
    );
    qty.reset();
    addedFlash(add);
  });
  if (isSoldOut(s)) {
    add.disabled = true;
    add.textContent = 'Sold out';
    qty.el.hidden = true;
  }
  if (only) {
    const see = document.createElement('button');
    see.type = 'button';
    see.className = 'btn-primary';
    see.textContent = `See the ${only.name}`;
    see.addEventListener('click', () => {
      o.close();
      openPage(only.slug, () => bundlePage(only));
    });
    o.body.querySelector('.pp-buy')!.append(see);
  } else o.body.querySelector('.pp-buy')!.append(qty.el, add);
  // With two bottles in the picture, the one for the chosen size stands out.
  const showSize = () => {
    const size = o.body.querySelector<HTMLInputElement>(
      `input[name="size-${s.id}"]:checked`,
    )?.value;
    o.body
      .querySelectorAll<HTMLImageElement>('.pp-art img[data-size]')
      .forEach((img) => img.classList.toggle('is-dim', img.dataset.size !== size));
  };
  if (sauceBottles(s).length > 1) {
    o.body.querySelector('.sizes')!.addEventListener('change', showSize);
    showSize();
  }
  return o;
}

function bottleCount(b: Bundle): string {
  const free = b.items.filter((it) => it.free).length;
  return `${b.items.length - free} bottles${free ? ` + ${free} FREE` : ''}${b.gift ? ` + ${b.gift.name}` : ''}`;
}

function bundlePage(b: Bundle): Overlay {
  const list = b.items.map((it) => byId.get(it.id)!);
  const o = createOverlay({ id: `p-${b.slug}`, title: b.name, className: 'product-page' });
  o.dialog.style.setProperty('--tint', list[0]?.color ?? '#d7261e');
  const retail = separately(b);
  o.body.innerHTML = `
    <div class="pp">
      <div class="pp-art pp-bundle">${giftImg(b)}${bottlesImg(bundleBottles(b))}</div>
      <div class="pp-info">
        <p class="pp-price">${money(b.price)}${retail > b.price ? ` <s>${money(retail)}</s> <span class="save">Save ${money(retail - b.price)}</span>` : ''}</p>
        ${bundleSoldOut(b) ? `<p class="sold-out sold-out-big">Sold out.${everythingSoldOut ? '' : " Check the other bundles for what's left."}</p>` : b.left ? `<p class="hurry hurry-big">🔥 ${onlyLeft(b.left)}</p>` : ''}
        ${!bundleSoldOut(b) && b.note ? `<p class="pp-note">${esc(b.note)}</p>` : ''}
        <p class="pp-size">${bottleCount(b)}:</p>
        <ul class="pp-list">${b.items
          .map((it, k) => {
            const s = list[k]!;
            return `<li><span class="dot" style="background:${s.color}"></span>${esc(s.name)} <small>${it.size}${bottleOf(s, it.size) ? ` ${bottleOf(s, it.size)}` : ''}</small> ${heatPeppers(info(s)?.heat ?? null)}${it.free ? ' <strong class="free">FREE</strong>' : ''}</li>`;
          })
          .join(
            '',
          )}${b.gift ? `<li><span class="dot" style="background:#fff;outline:1px solid #6b5a48"></span>${esc(b.gift.name)} <small>${esc(b.gift.note)}</small></li>` : ''}${b.freeShipping ? `<li><span class="dot" style="background:#2e7d32"></span>US shipping <strong class="free">FREE</strong></li>` : ''}</ul>
        <div class="pp-buy"></div>
        ${b.gift ? `<figure class="gift-full"><img src="./sauce-assets/${b.gift.fullPhoto}" alt="${esc(b.gift.alt)}" width="1000" height="973" loading="lazy" /><figcaption>The ${esc(b.gift.name)}, front and back. ${esc(b.gift.note)}.</figcaption></figure>` : ''}
      </div>
    </div>`;
  const qty = qtyPicker(b.left);
  const add = document.createElement('button');
  add.type = 'button';
  add.className = 'btn-primary';
  add.textContent = 'Add to cart';
  add.addEventListener('click', () => {
    cart.add(
      {
        key: `bundle:${b.slug}`,
        name: b.name,
        detail: `Bundle: ${b.items.map((it, k) => `${list[k]!.name} ${it.size}${it.free ? ' (FREE)' : ''}`).join(', ')}${b.gift ? ` + ${b.gift.name} (${b.gift.note.toLowerCase()})` : ''}${b.freeShipping ? ' + free US shipping' : ''}`,
        price: b.price,
      },
      qty.get(),
    );
    qty.reset();
    addedFlash(add);
  });
  if (bundleSoldOut(b)) {
    add.disabled = true;
    add.textContent = 'Sold out';
    qty.el.hidden = true;
  }
  o.body.querySelector('.pp-buy')!.append(qty.el, add);
  return o;
}

function extraPage(x: Extra): Overlay {
  const o = createOverlay({ id: `p-${x.id}`, title: x.name, className: 'product-page' });
  o.dialog.style.setProperty('--tint', '#7a5cc0');
  o.body.innerHTML = `
    <div class="pp">
      <div class="pp-art pp-extra"><img src="./sauce-assets/${x.photo}" alt="${esc(x.alt)}" width="900" height="596" /></div>
      <div class="pp-info">
        <p class="pp-price">${money(x.price)}</p>
        <p>${esc(x.description)}</p>
        <div class="pp-buy"></div>
      </div>
    </div>`;
  const qty = qtyPicker();
  const add = document.createElement('button');
  add.type = 'button';
  add.className = 'btn-primary';
  add.textContent = x.soldOut ? 'Sold out' : 'Add to cart';
  add.disabled = !!x.soldOut;
  qty.el.hidden = !!x.soldOut;
  add.addEventListener('click', () => {
    cart.add({ key: `extra:${x.id}`, name: x.name, detail: x.sub, price: x.price }, qty.get());
    qty.reset();
    addedFlash(add);
  });
  o.body.querySelector('.pp-buy')!.append(qty.el, add);
  return o;
}

// ---------- cart and "checkout" ----------

let cartOverlay: Overlay | null = null;
function openCart(): void {
  cartOverlay ??= createOverlay({ id: 'cart', title: 'Your cart', className: 'cart-page' });
  renderCart();
  cartOverlay.open();
}

/** The free sticker comes with sauce, not with an order of only extras. */
const getsFreebie = () => !!freebieNote && cart.lines().some((l) => !l.key.startsWith('extra:'));

function orderText(): string {
  const items = cart
    .lines()
    .map(
      (l) =>
        `- ${l.qty} x ${l.name}${l.detail.startsWith('Bundle') ? ' bundle' : ` (${l.detail})`}: ${money(l.qty * l.price)}${bundles.find((b) => l.key === `bundle:${b.slug}`)?.gift ? '\n  T-shirt size: ' : ''}`,
    );
  return `Hi Hobby Hot Sauce! I'd like to order:\n${items.join('\n')}${getsFreebie() ? '\n+ my free sticker' : ''}\nTotal: ${money(cart.total())}`;
}

function renderCart(checkout = false): void {
  if (!cartOverlay) return;
  const body = cartOverlay.body;
  const lines = cart.lines();
  if (!lines.length) {
    body.innerHTML = `<div class="cart-empty"><p>Your cart is empty.</p><button type="button" class="btn-primary" data-close>Keep shopping</button></div>`;
  } else if (!checkout) {
    body.innerHTML = `
      <ul class="cart-lines">${lines
        .map(
          (l) => `<li data-key="${esc(l.key)}">
            <div><strong>${esc(l.name)}</strong><span>${esc(l.detail)}</span></div>
            <div class="qty"><button type="button" data-d="-1" aria-label="One fewer ${esc(l.name)}">−</button><output>${l.qty}</output><button type="button" data-d="1" aria-label="One more ${esc(l.name)}">+</button></div>
            <b>${money(l.qty * l.price)}</b></li>`,
        )
        .join('')}</ul>
      ${getsFreebie() ? `<p class="cart-freebie">${esc(freebieNote)}</p>` : ''}
      <p class="cart-total">Total <b>${money(cart.total())}</b></p>
      <button type="button" class="btn-primary btn-wide" data-checkout>Checkout</button>
      <button type="button" class="btn-link" data-close>Keep shopping</button>`;
  } else {
    body.innerHTML = `
      <div class="checkout">
        <p class="checkout-big">To order, DM <a href="${instagram.url}" target="_blank" rel="noopener">@${instagram.handle}</a> on Instagram.</p>
        <p>Copy your order below and paste it into a message to us. We'll reply to confirm it and sort out pickup or shipping.</p>
        <pre class="order-text">${esc(orderText())}</pre>
        <button type="button" class="btn-primary btn-wide" data-copy>Copy my order</button>
        <a class="btn-insta btn-wide" href="${instagram.url}" target="_blank" rel="noopener">Open Instagram</a>
        <p class="pay-note">Ready to pay? Send it on Venmo to <strong>@${venmo.handle}</strong>.</p>
        <a class="btn-venmo btn-wide" href="${venmo.url}" target="_blank" rel="noopener">Pay with Venmo</a>
        <button type="button" class="btn-link" data-back>‹ Back to cart</button>
      </div>`;
  }
  body.querySelectorAll<HTMLButtonElement>('[data-d]').forEach((b) =>
    b.addEventListener('click', () => {
      const key = b.closest('li')!.dataset.key!;
      const line = cart.lines().find((l) => l.key === key)!;
      cart.setQty(key, line.qty + Number(b.dataset.d));
      renderCart();
    }),
  );
  body.querySelector('[data-checkout]')?.addEventListener('click', () => renderCart(true));
  body.querySelector('[data-back]')?.addEventListener('click', () => renderCart());
  body
    .querySelectorAll('[data-close]')
    .forEach((b) => b.addEventListener('click', () => cartOverlay!.close()));
  const copy = body.querySelector<HTMLButtonElement>('[data-copy]');
  copy?.addEventListener('click', () => {
    void copyText(orderText()).then((ok) => {
      copy.textContent = ok
        ? 'Copied ✓ Now paste it in a DM'
        : 'Press and hold the text above to copy';
      copy.classList.toggle('is-added', ok);
    });
  });
}

/**
 * Copies text. The Clipboard API only exists on https (and localhost), so on plain http, or if
 * it is refused, fall back to selecting a hidden textarea and execCommand('copy'), which also
 * works on older iPhones.
 */
async function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      /* fall through to the old way */
    }
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px;';
  // Inside the open <dialog>, so it is not inert.
  (document.querySelector('dialog[open]') ?? document.body).append(ta);
  ta.focus();
  ta.select();
  ta.setSelectionRange(0, text.length);
  let ok: boolean;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  ta.remove();
  return ok;
}

// ---------- page setup ----------

function updateCartButton(): void {
  const n = cart.count();
  const btn = document.querySelector<HTMLButtonElement>('.cart-button')!;
  const badge = btn.querySelector<HTMLElement>('.cart-count')!;
  badge.hidden = n === 0;
  badge.textContent = String(n);
  btn.setAttribute('aria-label', `Cart, ${n} item${n === 1 ? '' : 's'}`);
  btn.classList.remove('bump');
  void btn.offsetWidth;
  if (n) btn.classList.add('bump');
}

const bundleCard = (b: Bundle) => {
  const list = b.items.map((it) => byId.get(it.id)!);
  return card({
    id: b.slug,
    name: b.name,
    sub: bottleCount(b),
    price: `${money(b.price)}${!bundleSoldOut(b) && separately(b) > b.price ? ` <s aria-label="instead of ${money(separately(b))} bought separately" role="img">${money(separately(b))}</s>` : ''}`,
    art: giftImg(b) + bottlesImg(bundleBottles(b)),
    tint: list[0]?.color ?? '#d7261e',
    tag: b.tag,
    hurry: !!b.left,
    hurryText: b.left ? onlyLeft(b.left) : undefined,
    soldOut: bundleSoldOut(b),
  });
};
document.getElementById('bundle-grid')!.append(...bundles.filter((b) => !b.vault).map(bundleCard));
const sauceCard = (s: ShopSauce) => {
  const only = bundles.find((b) => b.slug === s.bundleOnly);
  return card({
    id: s.id,
    name: s.name,
    sub: info(s) ? heatPeppers(info(s)!.heat) : `${s.year} batch`,
    price: priceRange(s),
    art: bottlesImg(sauceBottles(s)),
    tint: s.color,
    bundleOnly: only && onlyIn(only),
    hurry: !only && isLimited(s),
    soldOut: isSoldOut(s),
  });
};
document
  .getElementById('sauce-grid')!
  .append(...shopSauces.filter((s) => s.year === 2026).map(sauceCard));
const vaultGrid = document.getElementById('vault-grid')!;
vaultGrid.append(
  ...bundles.filter((b) => b.vault).map(bundleCard),
  ...shopSauces.filter((s) => s.year < 2026).map(sauceCard),
);
document.getElementById('extras-grid')!.append(
  ...extras.map((x) =>
    card({
      id: x.id,
      name: x.name,
      sub: esc(x.sub),
      price: money(x.price),
      art: `<span class="extra-art"><img src="./sauce-assets/${x.photo}" alt="" width="900" height="596" loading="lazy" /></span>`,
      tint: '#7a5cc0',
      soldOut: x.soldOut,
    }),
  ),
);
vaultGrid.closest('section')!.hidden = !vaultGrid.children.length;

document.addEventListener('click', (e) => {
  const btn = (e.target as Element).closest<HTMLButtonElement>('.product-open');
  if (!btn) return;
  const id = btn.dataset.id!;
  const b = bundles.find((x) => x.slug === id);
  const x = extras.find((e) => e.id === id);
  if (b) openPage(id, () => bundlePage(b));
  else if (x) openPage(id, () => extraPage(x));
  else openPage(id, () => saucePage(byId.get(id)!));
});
document.querySelector('.cart-button')!.addEventListener('click', openCart);
// A cart saved on an earlier visit may hold things that have sold out, or are no longer listed: take them out.
for (const { key } of [...cart.lines()]) {
  const [id, size] = key.split('|');
  const bundle = bundles.find((b) => key === `bundle:${b.slug}`);
  const extra = extras.find((x) => key === `extra:${x.id}`);
  const sauce = byId.get(id!);
  const inStock = bundle
    ? !bundleSoldOut(bundle)
    : extra
      ? !extra.soldOut
      : !sauce?.bundleOnly && sauce?.sizes.some((z) => z.size === size && !z.soldOut);
  if (!inStock) cart.setQty(key, 0);
}
cart.onChange(updateCartButton);
updateCartButton();

const note = document.getElementById('freebie-note')!;
note.textContent = freebieNote;
note.hidden = !freebieNote || everythingSoldOut;
