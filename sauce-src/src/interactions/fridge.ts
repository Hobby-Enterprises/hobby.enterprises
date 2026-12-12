// Plan Q11 (default until the owner decides): tapping the fridge knocks one Hobby bottle out
// onto the carpet, where it spills. Tapping a fallen bottle opens its sauce card. The doormat
// hint turns into a "clean up" button that puts everything back.
import { sauces, type Sauce } from '../data/sauces';
import { ID, sceneEl } from '../scene/ids';
import { bottleMarkup, openSauceCard } from '../ui/sauceCard';
import { play } from '../util/random';
import { makeHotspot } from './hotspot';

const SVG_NS = 'http://www.w3.org/2000/svg';

// All in the mock-up coordinates of #column-front. The carpet line is y 594 and the bottom of
// the screen is y 700, so the (bigger) bottles land between about 630 and 675.
const FRIDGE_MOUTH = { x: 240, y: 545 };
// Fallen bottles are drawn bigger than the 44-unit bottle in bottleMarkup.
const BOTTLE_SCALE = 1.4;
// Landing spots in front of the fridge, clear of the doormat (x < 190).
// angle: how the bottle lies (+90 = cap to the right).
const SPOTS = [
  { x: 262, y: 642, angle: 96 },
  { x: 222, y: 660, angle: 84 },
  { x: 318, y: 655, angle: 88 },
  { x: 352, y: 633, angle: -97 },
  { x: 268, y: 672, angle: 92 },
];

interface Fallen {
  sauce: Sauce;
  group: SVGGElement;
  bottle: SVGGElement;
  puddle: SVGEllipseElement;
}

const fallen: Fallen[] = [];
let busy = false;

export function initFridge(onSpill: () => void): void {
  const fridge = sceneEl(ID.fridge);
  makeHotspot(fridge, 'Mini fridge full of hot sauce: knock a Hobby bottle out', () => {
    if (busy) return;
    if (fallen.length >= sauces.length) {
      shake(fridge);
      return;
    }
    knockOut(sauces[fallen.length], SPOTS[fallen.length], onSpill);
  });
}

function knockOut(sauce: Sauce, spot: (typeof SPOTS)[number], onSpill: () => void): void {
  busy = true;
  const layer = sceneEl(ID.floorBottles);
  const puddles = sceneEl(ID.puddles);
  const dir = Math.sign(spot.angle);
  const rad = (spot.angle * Math.PI) / 180;

  // The puddle comes out of the bottle's mouth, on the floor (bottle radius 7.5, scaled).
  const half = 22 * BOTTLE_SCALE;
  const mouth = { x: spot.x + half * Math.sin(rad), y: spot.y - half * Math.cos(rad) };
  const puddle = document.createElementNS(SVG_NS, 'ellipse');
  puddle.setAttribute('cx', String(mouth.x + dir * 12));
  puddle.setAttribute('cy', String(spot.y + 6.5 * BOTTLE_SCALE));
  puddle.setAttribute('rx', String(17 * BOTTLE_SCALE));
  puddle.setAttribute('ry', String(4.2 * BOTTLE_SCALE));
  puddle.setAttribute('fill', sauce.color);
  puddle.setAttribute('class', 'puddle');
  puddle.style.opacity = '0';
  puddles.append(puddle);

  const group = document.createElementNS(SVG_NS, 'g');
  group.setAttribute('transform', `translate(${spot.x} ${spot.y})`);
  group.setAttribute('class', 'fallen-bottle');
  group.dataset.slug = sauce.slug;
  const bottle = document.createElementNS(SVG_NS, 'g');
  bottle.innerHTML = `<g transform="scale(${BOTTLE_SCALE})">${bottleMarkup(sauce)}</g>`;
  group.append(bottle);
  layer.append(group);

  // Fly out of the fridge in an arc, land on its side, bounce once.
  const dx = FRIDGE_MOUTH.x - spot.x;
  const dy = FRIDGE_MOUTH.y - spot.y;
  const a = spot.angle;
  const flight = play(
    bottle,
    [
      { transform: `translate(${dx}px, ${dy}px) rotate(0deg) scale(0.55)`, opacity: 0 },
      {
        transform: `translate(${dx}px, ${dy}px) rotate(0deg) scale(0.7)`,
        opacity: 1,
        offset: 0.08,
      },
      {
        transform: `translate(${dx * 0.45}px, ${dy - 46}px) rotate(${a * 0.55}deg) scale(1)`,
        offset: 0.5,
        easing: 'cubic-bezier(.5,0,.9,.6)',
      },
      { transform: `translate(0px, 0px) rotate(${a + dir * 14}deg) scale(1)`, offset: 0.78 },
      { transform: `translate(0px, -5px) rotate(${a - dir * 6}deg) scale(1)`, offset: 0.9 },
      { transform: `translate(0px, 0px) rotate(${a}deg) scale(1)`, opacity: 1 },
    ],
    { duration: 900, easing: 'linear' },
  );

  // The cap pops off and lands on the floor next to the mouth.
  const cap = bottle.querySelector('.bottle-cap')!;
  const floor = { x: Math.sin(rad), y: Math.cos(rad) }; // world "down" in bottle coordinates
  play(
    cap,
    [
      { transform: 'translate(0px, 0px) rotate(0deg)' },
      { transform: `translate(${floor.x * -6}px, -12px) rotate(${dir * 120}deg)`, offset: 0.45 },
      { transform: `translate(${floor.x * 5}px, -7px) rotate(${dir * 200}deg)` },
    ],
    { duration: 500, delay: 760, easing: 'ease-out' },
  );

  play(
    puddle,
    [
      { transform: 'scale(0, 0)', opacity: 0.9 },
      { transform: 'scale(1, 1)', opacity: 0.9 },
    ],
    { duration: 1100, delay: 820, easing: 'cubic-bezier(.2,.8,.3,1)' },
  );

  const item: Fallen = { sauce, group, bottle, puddle };
  fallen.push(item);

  flight.finished.then(() => {
    makeHotspot(
      group,
      `${sauce.name}, spilled on the carpet: open its card`,
      () => openSauceCard(sauce),
      { opensDialog: true },
    );
    busy = false;
    onSpill();
  });
}

/** Puts every fallen bottle back in the fridge and mops up. */
export async function cleanUp(): Promise<void> {
  busy = true;
  const items = fallen.splice(0);
  await Promise.all(
    items.map(async ({ group, bottle, puddle }) => {
      const t = group.transform.baseVal.consolidate()?.matrix;
      const dx = FRIDGE_MOUTH.x - (t?.e ?? 0);
      const dy = FRIDGE_MOUTH.y - (t?.f ?? 0);
      const mop = play(puddle, [{ transform: 'scale(0, 0)', opacity: 0 }], {
        duration: 500,
        easing: 'ease-in',
      });
      const back = play(
        bottle,
        [{ transform: `translate(${dx}px, ${dy}px) rotate(0deg) scale(0.55)`, opacity: 0 }],
        { duration: 650, easing: 'cubic-bezier(.5,0,.5,1)' },
      );
      await Promise.all([mop.finished, back.finished]);
      group.remove();
      puddle.remove();
    }),
  );
  busy = false;
}

export function fallenCount(): number {
  return fallen.length;
}

function shake(el: SVGGElement): void {
  play(
    el,
    [
      { transform: 'translateX(0px)' },
      { transform: 'translateX(-3px)' },
      { transform: 'translateX(3px)' },
      { transform: 'translateX(-2px)' },
      { transform: 'translateX(0px)' },
    ],
    { duration: 320, fill: 'none' },
  );
}
