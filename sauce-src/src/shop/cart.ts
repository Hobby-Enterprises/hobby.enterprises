/** The cart: a list of lines kept in localStorage so it survives a reload. */
export interface CartLine {
  /** sauce slug + size, or "bundle:<slug>" */
  key: string;
  name: string;
  detail: string;
  price: number;
  qty: number;
}

const STORE = 'hobby-cart-v2'; // v2: real prices (drops carts saved with sample prices)
let lines: CartLine[] = load();
const listeners: Array<() => void> = [];

function load(): CartLine[] {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(STORE) ?? '[]');
    return Array.isArray(v) ? (v as CartLine[]) : [];
  } catch {
    return [];
  }
}

function save(): void {
  try {
    localStorage.setItem(STORE, JSON.stringify(lines));
  } catch {
    /* private mode: the cart still works until the page closes */
  }
  listeners.forEach((f) => f());
}

export const cart = {
  lines: () => lines,
  count: () => lines.reduce((n, l) => n + l.qty, 0),
  total: () => lines.reduce((n, l) => n + l.qty * l.price, 0),
  add(line: Omit<CartLine, 'qty'>, qty = 1): void {
    const found = lines.find((l) => l.key === line.key);
    if (found) found.qty += qty;
    else lines.push({ ...line, qty });
    save();
  },
  setQty(key: string, qty: number): void {
    lines =
      qty <= 0
        ? lines.filter((l) => l.key !== key)
        : lines.map((l) => (l.key === key ? { ...l, qty } : l));
    save();
  },
  clear(): void {
    lines = [];
    save();
  },
  onChange(f: () => void): void {
    listeners.push(f);
  },
};

export const money = (n: number) => `$${n % 1 ? n.toFixed(2) : n}`;
