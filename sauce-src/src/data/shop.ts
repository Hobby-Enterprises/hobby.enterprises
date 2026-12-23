/**
 * What the shop sells and for how much, from the owner's inventory spreadsheet
 * ("26 Sauce Inventory" tab). Stock counts are NOT published: a size is marked `limited` when the
 * sheet had fewer than 20 bottles, which shows "Hurry, limited quantities available".
 * 2026 sauces take their description, heat and label from sauces.json (`sauce` = its slug).
 */

/** Where the "checkout" sends people (also the phone on the desk). */
export const instagram = {
  handle: 'hobbyhotsauce',
  url: 'https://www.instagram.com/hobbyhotsauce/',
};

/** Payment (also the framed Venmo on the wall in the room). */
export const venmo = {
  handle: 'hobbyHotSauce',
  url: 'https://venmo.com/u/hobbyHotSauce',
};

/** Shown at the top of the shop. Set to '' to hide it. */
export const pricesNote = '';

/**
 * Everything is out of stock (2026-12-23): every size, and so every bundle, shows "Sold out" and
 * can't be bought. To sell again, set this to false: each size then goes back to its own `soldOut`
 * below. Also take "(sold out)" off the sizes in sauces.json (the fridge cards and plain version).
 */
export const everythingSoldOut: boolean = true;

export interface ShopSize {
  size: string;
  price: number;
  /** The bottle it comes in ("woozy", "swing top"), shown under the size. */
  bottle?: string;
  /** Photo for this size, when it differs from the sauce's (the 8 oz swing tops). */
  photo?: string;
  /** Fewer than 20 left: show "Hurry, limited quantities". */
  limited?: boolean;
  /** None left: shown, but can't be added to the cart (nor can any bundle with it). */
  soldOut?: boolean;
}

export interface ShopSauce {
  id: string;
  name: string;
  year: number;
  /** sauces.json slug, for the 2026 sauces. */
  sauce?: string;
  /** Used when there is no sauces.json entry. */
  description?: string;
  /** Short name for a drawn bottle's label (when there is no photo). */
  short?: string;
  color: string;
  cap: string;
  /** File in public/sauce-assets/bottles/ (without .webp), or null to draw a bottle. */
  photo: string | null;
  sizes: ShopSize[];
}

const stock: ShopSauce[] = [
  // 2026
  {
    id: 'tube-man',
    name: 'Tube Man',
    year: 2026,
    sauce: 'tube-man',
    color: '#d7261e',
    cap: '#1f8f3a',
    photo: 'tube-man',
    sizes: [
      { size: '5 oz', price: 10, limited: true, bottle: 'woozy' },
      // The 8 oz sold out (2026-12-15), so the bundles with it are sold out too.
      { size: '8 oz', price: 15, soldOut: true, bottle: 'swing top', photo: 'tube-man-8oz' },
    ],
  },
  {
    id: 'vole',
    name: 'Vole 2X Spicy',
    year: 2026,
    sauce: 'vole',
    color: '#d9381e',
    cap: '#f58a3c',
    photo: 'vole',
    // The 2026 Vole sold out (2026-12-12); the bundles that had it now have the 2024 Vole.
    sizes: [{ size: '8 oz', price: 10, soldOut: true, bottle: 'swing top', photo: 'vole-8oz' }],
  },
  {
    id: 'toad',
    name: 'Toad',
    year: 2026,
    sauce: 'toad',
    color: '#6a8f2a',
    cap: '#1d6b2a',
    photo: 'toad',
    // Sold out (2026-12-15), and taken out of the bundles.
    sizes: [
      { size: '5 oz', price: 7, soldOut: true, bottle: 'woozy' },
      { size: '8 oz', price: 10, soldOut: true, bottle: 'swing top', photo: 'toad-8oz' },
    ],
  },
  {
    id: 'oops',
    name: 'Oops',
    year: 2026,
    sauce: 'oops',
    color: '#e0a21a',
    cap: '#2b231c',
    photo: 'oops',
    sizes: [{ size: '5 oz', price: 7 }],
  },
  {
    id: 'j5',
    name: 'Juice 5',
    year: 2026,
    sauce: 'j5',
    color: '#d4220f',
    cap: '#c1121f',
    photo: 'j5',
    sizes: [{ size: '5 oz', price: 7 }],
  },
  // From the vault (older batches). Ingredients from the Hobby label archive.
  {
    id: 'juice4-2025',
    name: 'Juice 4 You',
    year: 2025,
    description: 'The 2025 Juice. The fourth year of the longest-running Hobby sauce.',
    color: '#b3120e',
    cap: '#1f8f3a',
    photo: 'juice4-2025',
    sizes: [{ size: '5 oz', price: 7, limited: true }],
  },
  {
    id: 'toad-2024',
    name: 'Toad',
    year: 2024,
    description: 'The 2024 Toad: a mild green sauce. Fermented peppers, brine and salt.',
    color: '#7aa62a',
    cap: '#7cc242',
    photo: 'toad-2024',
    sizes: [{ size: '5 oz', price: 7, limited: true }],
  },
  {
    id: 'juic3-2024',
    name: 'Juice 3',
    year: 2024,
    description:
      'The 2024 Juice. Fermented peppers, onion, carrot, pineapple, tamarind, garlic and lime.',
    color: '#e6311d',
    cap: '#c13fd6',
    photo: 'juic3-2024',
    sizes: [{ size: '5 oz', price: 7, limited: true }],
  },
  {
    id: 'vole-2024',
    name: 'Vole',
    year: 2024,
    description: 'The 2024 Vole: a hot one. Fermented peppers, brine, vinegar and salt.',
    color: '#d9381e',
    cap: '#f58a3c',
    photo: 'vole-2024',
    sizes: [{ size: '5 oz', price: 7, limited: true }],
  },
  {
    id: 'sma-2024',
    name: 'Shit My Ass',
    short: 'SMA',
    year: 2024,
    description: 'The 2024 superhot. Made with Trinidad Scorpions and other superhots.',
    color: '#6b2e12',
    cap: '#111111',
    photo: 'sma-2024',
    sizes: [{ size: '3.5 oz', price: 5 }],
  },
];

export const shopSauces: ShopSauce[] = everythingSoldOut
  ? stock.map((s) => ({ ...s, sizes: s.sizes.map((z) => ({ ...z, soldOut: true })) }))
  : stock;

export interface BundleItem {
  id: string;
  size: string;
  /** Thrown in for free: shown with a FREE badge (its price still counts toward "Save"). */
  free?: boolean;
}

export interface Bundle {
  slug: string;
  name: string;
  /** Short tag on the card. */
  tag: string;
  /** One line under the price on the bundle's page. */
  note?: string;
  /** Show in "From the Vault" (older batches) instead of Bundles. */
  vault?: boolean;
  items: BundleItem[];
  price: number;
}

export const bundles: Bundle[] = [
  {
    slug: 'lineup-2026',
    name: 'The Big 2026 Lineup for Sauceaholics',
    tag: '+ FREE SMA',
    note: 'The 2026 sauces, in the big 8 oz swing-top bottle where there is one. The 2026 Vole sold out, so you get the 2024 Vole instead, and Toad sold out.',
    items: [
      { id: 'tube-man', size: '8 oz' },
      { id: 'vole-2024', size: '5 oz' },
      { id: 'oops', size: '5 oz' },
      { id: 'j5', size: '5 oz' },
      { id: 'sma-2024', size: '3.5 oz', free: true },
    ],
    price: 39,
  },
  {
    slug: 'modest-lineup-2026',
    name: 'The Modest 2026 Lineup',
    tag: '+ FREE SMA',
    note: 'The 2026 sauces, in the small bottle where there is one. The 2026 Vole sold out, so you get the 2024 Vole instead, and Toad sold out.',
    items: [
      { id: 'tube-man', size: '5 oz' },
      { id: 'vole-2024', size: '5 oz' },
      { id: 'oops', size: '5 oz' },
      { id: 'j5', size: '5 oz' },
      { id: 'sma-2024', size: '3.5 oz', free: true },
    ],
    price: 33,
  },
  {
    // Was "2026 5 oz Core Sampler"; the slug stays so carts and links keep working.
    slug: 'core-sampler-2026',
    name: 'The No Flip 2026 Lineup',
    tag: 'No swing tops',
    note: 'Every 2026 sauce still in stock that comes in a small bottle, so no swing tops.',
    items: [
      { id: 'tube-man', size: '5 oz' },
      { id: 'oops', size: '5 oz' },
      { id: 'j5', size: '5 oz' },
    ],
    price: 25,
  },
  {
    // Was "2026 8 oz Trio" with the 2026 Vole, which sold out.
    slug: 'trio-2026',
    name: 'Swing Tops + Vintage Vole',
    tag: 'Sampler',
    note: 'Tube Man in the big 8 oz swing top, plus the 2024 Vole (the 2026 Vole and Toad sold out).',
    items: [
      { id: 'tube-man', size: '8 oz' },
      { id: 'vole-2024', size: '5 oz' },
    ],
    price: 26,
  },
  {
    slug: 'heat-seeker-duo',
    name: 'Heat Seeker Duo',
    tag: 'Variety',
    // Was the 2024 Vole + SMA; the 2024 Vole isn't hot enough for it (2026-12-15).
    note: 'The two hottest sauces we have left: this year’s Oops and the superhot Shit My Ass.',
    items: [
      { id: 'oops', size: '5 oz' },
      { id: 'sma-2024', size: '3.5 oz' },
    ],
    price: 10,
  },
  {
    slug: 'juice-flight',
    name: 'Juice Series Flight',
    tag: 'Variety',
    items: [
      { id: 'j5', size: '5 oz' },
      { id: 'juice4-2025', size: '5 oz' },
      { id: 'juic3-2024', size: '5 oz' },
    ],
    price: 17,
  },
  {
    slug: 'vault-clearance',
    name: '2024-2025 Vault Clearance Pack',
    tag: 'Clearance',
    vault: true,
    items: [
      { id: 'juice4-2025', size: '5 oz' },
      { id: 'toad-2024', size: '5 oz' },
      { id: 'juic3-2024', size: '5 oz' },
      { id: 'vole-2024', size: '5 oz' },
      { id: 'sma-2024', size: '3.5 oz' },
    ],
    price: 23,
  },
  {
    slug: 'throwback-2024',
    name: '2024 Throwback 4-Pack',
    tag: 'Clearance',
    vault: true,
    items: [
      { id: 'toad-2024', size: '5 oz' },
      { id: 'juic3-2024', size: '5 oz' },
      { id: 'vole-2024', size: '5 oz' },
      { id: 'sma-2024', size: '3.5 oz' },
    ],
    price: 19,
  },
];
