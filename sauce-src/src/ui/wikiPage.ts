import { party } from '../data/party';
import { sauces, type Sauce } from '../data/sauces';
import { shopSauces } from '../data/shop';
import { createOverlay, type Overlay } from './dialog';

let overlay: Overlay | null = null;

/**
 * The monitor's Hobbypedia article, "Hobby 2026 Sauces". It replaced the Hobby Party page once the
 * party (2026-12-12) was over; that page is kept as a picture in the Release section.
 * Descriptions and heat come from sauces.json and sizes from the shop, so the article keeps up
 * with them. The jokes and the heat chart's "Goes with" column are written here.
 */
export function openWikiPage(): void {
  overlay ??= build();
  overlay.open();
}

const ORDER = ['tube-man', 'vole', 'toad', 'oops', 'j5'];
const GOES_WITH: Record<string, string> = {
  vole: 'Tacos, burritos, eggs, soups, chili',
  oops: 'Steak, tacos, chicken, rice bowls',
  toad: 'Anything',
  j5: 'Drinking, probably',
  'tube-man': 'Breakfast, lunch, dinner, Asian food',
};

const heatOf = (s: Sauce) => Number(s.heat?.match(/\d/)?.[0] ?? 0);
const chilies = (s: Sauce) =>
  `<span class="heat" role="img" aria-label="Heat ${heatOf(s)} out of 5">${'🌶️'.repeat(heatOf(s))}</span>`;
const link = (s: Sauce) => `<a href="#wiki-${s.slug}">${s.name}</a>`;
const bottle = (s: Sauce, alt: string) =>
  `<img src="./sauce-assets/bottles/${s.slug}.webp" alt="${alt}" width="282" height="1060" loading="lazy" />`;
const shopFor = (s: Sauce) => shopSauces.find((x) => x.sauce === s.slug);

/** "5 oz woozy · 8 oz swing top (sold out)", from the shop. */
function sizesOf(s: Sauce): string {
  const shop = shopFor(s);
  if (!shop) return s.sizes.join(', ');
  return shop.sizes
    .map(
      (z) =>
        `${z.size}${z.bottle ? ` ${z.bottle}` : ''}${z.soldOut ? ' <span class="wp-soldout">(sold out)</span>' : ''}`,
    )
    .join(' · ');
}
const allSoldOut = (s: Sauce) => shopFor(s)?.sizes.every((z) => z.soldOut) ?? false;

function build(): Overlay {
  const list = ORDER.map((slug) => sauces.find((s) => s.slug === slug)).filter(
    (s): s is Sauce => !!s,
  );
  const byHeat = [...list].sort((a, b) => heatOf(b) - heatOf(a));
  const hottest = byHeat[0]!;
  const newOne = list.find((s) => s.slug === 'tube-man') ?? list[0]!;
  const gone = list.filter(allSoldOut);
  const names = list.map(link);
  const o = createOverlay({
    id: 'wiki',
    title: 'Hobbypedia: Hobby 2026 Sauces',
    className: 'wiki',
  });
  o.body.innerHTML = `
    <article class="wp">
      <p class="wp-brand" aria-hidden="true">Hobbypedia<small>The Free Sauce-cyclopedia</small></p>
      <h3 class="wp-title">Hobby 2026 Sauces</h3>
      <p class="wp-from">From Hobbypedia, the free sauce-cyclopedia</p>
      <p class="wp-hatnote">"2026 lineup" redirects here. For the release party, see <a href="#wiki-release">Hobby Party</a>.</p>

      <aside class="wp-infobox" aria-label="Summary">
        <div class="wp-cap">Hobby 2026 Sauces</div>
        <div class="wp-shelf">${list.map((s) => bottle(s, '')).join('')}</div>
        <div class="wp-shelf-cap">The 2026 lineup, left to right</div>
        <table>
          <tr><th scope="row">Maker</th><td>Hobby Hot Sauce</td></tr>
          <tr><th scope="row">Made at</th><td>Hobby HQ, Glen Arm, Maryland</td></tr>
          <tr><th scope="row">Sauces</th><td>${list.length}</td></tr>
          <tr><th scope="row">New this year</th><td>${link(newOne)}</td></tr>
          <tr><th scope="row">Hottest</th><td>${link(hottest)} ${chilies(hottest)}</td></tr>
          <tr><th scope="row">Released</th><td>December 12, 2026, at the <a href="#wiki-release">Hobby Party</a></td></tr>
          <tr><th scope="row">Preceded by</th><td>Hobby 2025 Sauces</td></tr>
        </table>
      </aside>

      <p><b>Hobby 2026 Sauces</b> is the 2026 lineup of ${['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'][list.length] ?? list.length} hot sauces by Hobby Hot Sauce: the new ${names.slice(0, -1).join(', ')} and ${names.at(-1)}. Each one is the result of a year's worth of tears, beers, and sweat spent to sprout, garden, pick, chop, ferment, and blend.</p>
      <p>Critics<sup class="wp-cite">[who?]</sup> agree that the 2026 batch runs hot. Vole is way spicier than its 2023 and 2024 versions, and Toad is much hotter than in previous years. The lineup was released at the 2026 <a href="#wiki-release">Hobby Party</a> in Glen Arm, Maryland, the eighth year of the tradition.</p>

      <a class="cta" href="./shop.html">Buy sauce in the Hobby shop</a>

      <h4 class="wp-h2" id="wiki-lineup">The lineup</h4>
      ${list
        .map(
          (s) => `
      <section class="wp-sauce" aria-labelledby="wiki-${s.slug}">
        <h5 class="wp-h3" id="wiki-${s.slug}">${s.name} ${chilies(s)}</h5>
        ${bottle(s, `${s.name} bottle`)}
        <p>${s.description}</p>
        <p class="wp-meta">Heat: ${s.heat ?? '?'} · ${sizesOf(s)}</p>
      </section>`,
        )
        .join('')}

      <h4 class="wp-h2" id="wiki-heat">Heat chart</h4>
      <table class="wp-table">
        <tr><th scope="col">Sauce</th><th scope="col">Heat</th><th scope="col">Goes with</th></tr>
        ${byHeat
          .map(
            (s) =>
              `<tr><td>${link(s)}</td><td>${chilies(s)}</td><td>${GOES_WITH[s.slug] ?? ''}</td></tr>`,
          )
          .join('')}
      </table>

      <h4 class="wp-h2" id="wiki-release">Release</h4>
      <p>The 2026 sauces debuted at the <b>Hobby Party</b>, the annual Hobby Hot Sauce release party, held as a potluck at ${party.place} on ${party.date.replace(/^\w+, /, '')}. Guests arrived at 1 PM with a hot or cold dish, savory or sweet, to enjoy with the new batch.</p>
      <figure class="wiki-shot">
        <img src="./sauce-assets/hobbypedia-screen.webp" width="1714" height="1288" loading="lazy"
          alt="The Hobbypedia article for the 2026 Hobby Party: December 12, 2026 at Hobby HQ, Glen Arm, Maryland, a potluck at 1 PM. The new sauce was Tube Man." />
        <figcaption>The Hobby Party 2026 page, from before the party.</figcaption>
      </figure>

      <h4 class="wp-h2" id="wiki-buy">Getting a bottle</h4>
      <p>Bottles are sold through the <a href="./shop.html">Hobby shop</a>. Orders go through Instagram (<a href="https://www.instagram.com/hobbyhotsauce/">@hobbyhotsauce</a>) and are paid with Venmo (<a href="https://venmo.com/u/hobbyHotSauce">@hobbyHotSauce</a>). ${gone.length === list.length ? 'The 2026 sauces are all sold out' : 'Quantities are limited'}${gone.length && gone.length < list.length ? `, and ${gone.map((s) => s.name).join(' and ')} ${gone.length > 1 ? 'are' : 'is'} already gone` : ''}.</p>

      <h4 class="wp-h2" id="wiki-see-also">See also</h4>
      <ul>
        <li><a href="#wiki-release">Hobby Party</a></li>
        <li><a href="./shop.html">The Hobby shop</a></li>
        <li><a href="https://www.hobby.enterprises/games/whackavole/" target="_blank" rel="noopener">Whack-A-Vole</a></li>
      </ul>

      <p class="wp-cats">Categories: Hobby Hot Sauce · 2026 in sauce · Sauces of Glen Arm, Maryland · Things that are too spicy</p>
    </article>`;
  // Links within the article scroll the overlay instead of changing the page's address.
  o.body.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#wiki-"]');
    if (!a) return;
    e.preventDefault();
    o.body.querySelector(a.getAttribute('href')!)?.scrollIntoView({ behavior: 'smooth' });
  });
  return o;
}
