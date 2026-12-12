// Dirt the dog. Two photos of the same sitting pose: calm (mouth closed) and happy (smiling,
// tongue out). Idles move the whole dog: breathing (CSS, scene.css), a random head tilt, shuffle
// or perk-up, and now and then a happy spell: he smiles, pants and wags. Petting him does the
// same with a hop, a wiggle and a heart.
import { ID, sceneEl } from '../scene/ids';
import { jittered, pick, play, prefersReducedMotion } from '../util/random';
import { makeHotspot } from './hotspot';

const SVG_NS = 'http://www.w3.org/2000/svg';

const IDLES: Keyframe[][] = [
  // head tilt
  [
    { transform: 'rotate(0deg)' },
    { transform: 'rotate(-3deg)', offset: 0.3 },
    { transform: 'rotate(-3deg)', offset: 0.7 },
    { transform: 'rotate(0deg)' },
  ],
  // shuffle paws
  [
    { transform: 'translateX(0px)' },
    { transform: 'translateX(1.5px)', offset: 0.25 },
    { transform: 'translateX(-1px)', offset: 0.5 },
    { transform: 'translateX(0px)' },
  ],
  // little perk-up
  [
    { transform: 'translateY(0px) scaleY(1)' },
    { transform: 'translateY(-3px) scaleY(1.02)', offset: 0.35 },
    { transform: 'translateY(0px) scaleY(1)' },
  ],
];

// Happy butt-wiggle: side to side, pivoting at the paws.
const WIGGLE: Keyframe[] = [
  { transform: 'rotate(0deg)' },
  { transform: 'rotate(3deg)', offset: 0.15 },
  { transform: 'rotate(-3deg)', offset: 0.35 },
  { transform: 'rotate(2.5deg)', offset: 0.55 },
  { transform: 'rotate(-2deg)', offset: 0.75 },
  { transform: 'rotate(0deg)' },
];

const HOP: Keyframe[] = [
  { transform: 'translateY(0px) rotate(0deg)' },
  { transform: 'translateY(-14px) rotate(-4deg)', offset: 0.3, easing: 'ease-in' },
  { transform: 'translateY(0px) rotate(2deg)', offset: 0.55 },
  { transform: 'translateY(-5px) rotate(0deg)', offset: 0.75, easing: 'ease-in' },
  { transform: 'translateY(0px) rotate(0deg)' },
];

// A sitting dog's wag: the tail sweeps along the carpet, lifting a little at each end.
const WAG: Keyframe[] = [
  { transform: 'rotate(4deg)' },
  { transform: 'rotate(-22deg)' },
  { transform: 'rotate(4deg)' },
];

export function initDog(): void {
  const dog = sceneEl(ID.dog);
  const body = sceneEl(ID.dogBody);
  const calm = sceneEl(ID.dogCalm);
  const happy = sceneEl(ID.dogHappy);
  const tail = sceneEl(ID.dogTail);
  const hearts = sceneEl(ID.dogHearts);

  let happyUntil = 0;
  let calmTimer = 0;
  let wag: Animation | null = null;

  const setHappy = (on: boolean) => {
    // Quick crossfade so the swap reads as a change of expression, not a jump cut.
    const ms = prefersReducedMotion() ? 0 : 120;
    for (const [el, show] of [
      [happy, on],
      [calm, !on],
      [tail, on],
    ] as const) {
      el.animate([{ opacity: show ? 1 : 0 }], { duration: ms, fill: 'forwards' });
    }
    body.classList.toggle('is-panting', on);
    wag?.cancel();
    wag = null;
    if (on && !prefersReducedMotion()) {
      wag = tail.animate(WAG, { duration: 260, iterations: Infinity, easing: 'ease-in-out' });
    }
  };

  // Smile, pant and wag for ms milliseconds (extends a happy spell already running).
  const beHappy = (ms: number) => {
    happyUntil = Math.max(happyUntil, performance.now() + ms);
    if (!calmTimer) setHappy(true);
    window.clearTimeout(calmTimer);
    calmTimer = window.setTimeout(() => {
      calmTimer = 0;
      setHappy(false);
    }, happyUntil - performance.now());
  };

  jittered(3000, 8000, () => {
    if (calmTimer) return; // already happy: let him pant
    if (Math.random() < 0.3) {
      beHappy(3500 + Math.random() * 2500);
      body.animate(WIGGLE, { duration: 900, easing: 'ease-in-out' });
    } else {
      body.animate(pick(IDLES), { duration: 1400, easing: 'ease-in-out' });
    }
  });

  makeHotspot(dog, 'Dirt the dog: pet', () => {
    beHappy(4500);
    play(body, HOP, { duration: 700, fill: 'none' }).finished.then(() => {
      if (!prefersReducedMotion()) body.animate(WIGGLE, { duration: 900, easing: 'ease-in-out' });
    });
    heart(hearts);
  });
}

function heart(layer: SVGGElement): void {
  const h = document.createElementNS(SVG_NS, 'path');
  const x = 150 + Math.random() * 16;
  h.setAttribute(
    'd',
    `M${x} 470 c -2 -3 -7 -2 -7 2 c 0 3 4 5 7 8 c 3 -3 7 -5 7 -8 c 0 -4 -5 -5 -7 -2z`,
  );
  h.setAttribute('fill', '#e53935');
  layer.append(h);
  play(
    h,
    [
      { transform: 'translateY(0px)', opacity: 0 },
      { transform: 'translateY(-8px)', opacity: 1, offset: 0.2 },
      { transform: 'translateY(-34px)', opacity: 0 },
    ],
    { duration: 1100, easing: 'ease-out' },
  ).finished.then(() => h.remove());
}
