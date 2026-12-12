import data from './sauces.json';

export interface Sauce {
  slug: string;
  name: string;
  short: string;
  /** Signature bottle colour, used everywhere this sauce appears. */
  color: string;
  /** Cap colour, from the label archive. */
  cap: string;
  /** null until the owner provides it. */
  heat: string | null;
  description: string;
  sizes: string[];
  /**
   * File name in public/sauce-assets/labels/ (the whole label, shown on the card), or null to draw a
   * plain label. The bottle in the scene uses the matching <slug>-front.webp crop.
   */
  label: string | null;
}

export const sauces: Sauce[] = data;

export const PLACEHOLDER = '[OWNER TO PROVIDE]';
