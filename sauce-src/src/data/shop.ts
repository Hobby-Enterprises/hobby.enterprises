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

/** Shown at the top of the shop, and in the cart once it has any sauce in it (an order of only
 *  extra stickers doesn't get a free one). Set to '' to hide it. */
export const freebieNote = 'Every sauce order comes with a free Hobby Hot Sauce sticker.';

/**
 * Set to true to close the shop: every size, and so every bundle, shows "Sold out" and can't be
 * bought. When false, each size has its own `soldOut` below. Keep the "(sold out)" on the sizes in
 * sauces.json (the fridge cards and plain version) in step.
 */
export const everythingSoldOut: boolean = false;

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
  /** Not sold on its own: listed, but points to the bundle with this slug. */
  bundleOnly?: string;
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
      { size: '5 oz', price: 10, soldOut: true, bottle: 'woozy' },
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
    bundleOnly: 'juice-cleanse',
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
    name: 'Toad XCX',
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
    sizes: [{ size: '3.5 oz', price: 5, limited: true }],
  },
];

export const shopSauces: ShopSauce[] = everythingSoldOut
  ? stock.map((s) => ({ ...s, sizes: s.sizes.map((z) => ({ ...z, soldOut: true })) }))
  : stock;

/** Things that aren't sauce. */
export interface Extra {
  id: string;
  name: string;
  /** Short line on the card. */
  sub: string;
  description: string;
  price: number;
  /** File in public/sauce-assets/. */
  photo: string;
  alt: string;
  soldOut?: boolean;
}

export const extras: Extra[] = [
  {
    id: 'sticker',
    name: 'Extra Sticker',
    sub: 'Holographic',
    description:
      'A shiny holographic Hobby Hot Sauce sticker. You get one free with every sauce order. These are for when one is not enough.',
    price: 1,
    photo: 'sticker.webp',
    alt: 'Holographic Hobby Hot Sauce sticker',
    soldOut: everythingSoldOut,
  },
];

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
  /** Only this many left: shown on the card and the bundle's page, and the most you can pick. */
  left?: number;
  /** Shipped at no extra cost, within the US. */
  freeShipping?: boolean;
  /** Something in the bundle that isn't a sauce. Photos are files in public/sauce-assets/: `photo` stands
   *  behind the bottles, `fullPhoto` is shown on the bundle's page. */
  gift?: { name: string; note: string; photo: string; fullPhoto: string; alt: string };
  /** Show in "From the Vault" (older batches) instead of Bundles. */
  vault?: boolean;
  items: BundleItem[];
  price: number;
}

/**
 * Juice 4 You (3 left) is only in the Juice Cleanse, so running out of it only ends that one.
 * Hold back 3 bottles of Juice 3 for it too.
 * Coming once it has a name: 2024 Toad + 2024 Vole, $12.
 */
export const bundles: Bundle[] = [
  {
    slug: 'one-of-everything',
    name: 'One of Everything',
    tag: 'Free US shipping',
    note: 'One of every sauce we still sell on its own. Juice 4 You is only in the Juice Cleanse.',
    gift: {
      name: 'Hobby T-shirt',
      note: 'While supplies last',
      photo: 'tee-back.webp',
      fullPhoto: 'tee-front-back.webp',
      alt: 'The Hobby T-shirt, tan with green print. Front: Hobby Hot Sauce, Est. 2019. Back: a wavy tube man in a pepper patch.',
    },
    items: [
      { id: 'oops', size: '5 oz' },
      { id: 'j5', size: '5 oz' },
      { id: 'toad-2024', size: '5 oz' },
      { id: 'juic3-2024', size: '5 oz' },
      { id: 'vole-2024', size: '5 oz' },
      { id: 'sma-2024', size: '3.5 oz' },
    ],
    freeShipping: true,
    price: 45,
  },
  {
    slug: 'fan-favorites',
    name: '2026 Fan Favorites',
    tag: 'New batch',
    note: 'Two of our favorite 2026 sauces.',
    items: [
      { id: 'oops', size: '5 oz' },
      { id: 'j5', size: '5 oz' },
    ],
    price: 12,
  },
  {
    slug: 'hobby-sampler',
    name: 'The Hobby Sampler',
    tag: 'Save $5',
    note: 'The same six sauces as One of Everything, without the T-shirt.',
    items: [
      { id: 'oops', size: '5 oz' },
      { id: 'j5', size: '5 oz' },
      { id: 'toad-2024', size: '5 oz' },
      { id: 'juic3-2024', size: '5 oz' },
      { id: 'vole-2024', size: '5 oz' },
      { id: 'sma-2024', size: '3.5 oz' },
    ],
    price: 35,
  },
  {
    slug: 'juice-cleanse',
    name: 'Juice Cleanse',
    tag: 'Only 3 left',
    left: 3,
    note: 'All three Juices: 2024, 2025 and 2026. These are the last 3 bottles of Juice 4 You.',
    items: [
      { id: 'juic3-2024', size: '5 oz' },
      { id: 'juice4-2025', size: '5 oz' },
      { id: 'j5', size: '5 oz' },
    ],
    price: 18,
  },
  {
    slug: 'oops-sma',
    name: 'Oops, I Shit My Ass',
    tag: 'Hottest',
    note: 'The two hottest sauces we have left: this year’s Oops and the superhot Shit My Ass.',
    items: [
      { id: 'oops', size: '5 oz' },
      { id: 'sma-2024', size: '3.5 oz' },
    ],
    price: 10,
  },
  {
    slug: 'juice-box',
    name: 'Juice Box',
    tag: 'Old + new',
    note: 'Juice 3 from 2024 and this year’s Juice 5.',
    items: [
      { id: 'juic3-2024', size: '5 oz' },
      { id: 'j5', size: '5 oz' },
    ],
    price: 12,
  },
  {
    slug: 'throwback-2024',
    name: '2024 Throwback 4-Pack',
    tag: 'Throwback',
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
