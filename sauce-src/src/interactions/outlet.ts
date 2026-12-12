import { ID, sceneEl } from '../scene/ids';
import { between, jittered, play, prefersReducedMotion } from '../util/random';
import { makeHotspot, setHotspotHidden } from './hotspot';

const SVG_NS = 'http://www.w3.org/2000/svg';

const SPARK_FRAMES: Keyframe[] = [
  { opacity: 0, transform: 'scale(0.6)' },
  { opacity: 1, transform: 'scale(1.1)', offset: 0.15 },
  { opacity: 0.2, transform: 'scale(0.8)', offset: 0.35 },
  { opacity: 1, transform: 'scale(1)', offset: 0.5 },
  { opacity: 0, transform: 'scale(0.7)' },
];

// The fire: taps needed to put it out, and how big it gets if left alone.
const FIRE_HP = 3;
const FIRE_START = 1.2;
const FIRE_MAX = 2.4;
const FIRE_GROW_STEP = 0.2;
const FIRE_GROW_MS = 2500;
// Where the smoke comes from, in #column-front coordinates (just above the outlet).
const FIRE_BASE = { x: 345, y: 385 };

/**
 * Random small sparks every 4-12 s. A tap makes a big spark, the lights flicker, and the wall
 * above the outlet catches fire. Tapping the fire three times puts it out and leaves a scorch.
 */
export function initOutlet(): void {
  const outlet = sceneEl(ID.outlet);
  const spark = sceneEl(ID.outletSpark);
  const flicker = sceneEl<SVGRectElement>(ID.lightsFlicker);
  const fire = sceneEl(ID.outletFire);
  const grow = fire.querySelector<SVGGElement>('.fire-grow')!;
  const smoke = sceneEl(ID.fireSmoke);
  const scorch = sceneEl(ID.outletScorch);
  let lastBig = -Infinity; // so a tap right after the page loads still counts

  let burning = false;
  let hp = 0;
  let size = 0;
  let growTimer = 0;

  const setSize = (to: number, ms: number) => {
    grow.animate([{ transform: `scale(${to})` }], {
      duration: ms,
      easing: 'cubic-bezier(.2,.8,.3,1)',
      fill: 'forwards',
    });
    size = to;
  };

  const ignite = () => {
    if (burning) return;
    burning = true;
    hp = FIRE_HP;
    fire.classList.add('is-burning');
    grow.animate([{ transform: 'scale(0.15)' }], { duration: 0, fill: 'forwards' });
    fire.animate([{ opacity: 1 }], { duration: 150, fill: 'forwards' });
    setSize(FIRE_START, 700);
    setHotspotHidden(fire, false);
    // Left alone, it creeps up the wall toward the desk.
    growTimer = window.setInterval(() => {
      if (size < FIRE_MAX) setSize(Math.min(FIRE_MAX, size + FIRE_GROW_STEP), 900);
    }, FIRE_GROW_MS);
  };

  const douse = () => {
    if (!burning) return;
    hp -= 1;
    puff(smoke, 3);
    if (hp > 0) {
      setSize(Math.max(0.45, size * 0.6), 250);
      return;
    }
    // Out.
    burning = false;
    window.clearInterval(growTimer);
    setHotspotHidden(fire, true);
    setSize(0, 300);
    fire.animate([{ opacity: 0 }], { duration: 300, delay: 150, fill: 'forwards' });
    window.setTimeout(() => fire.classList.remove('is-burning'), 500);
    puff(smoke, 7);
    scorch.style.display = 'inline';
  };

  makeHotspot(fire, 'Fire! Tap to put it out', douse);
  setHotspotHidden(fire, true);

  jittered(4000, 12000, () => {
    spark.animate(SPARK_FRAMES, { duration: 380, easing: 'linear' });
  });

  makeHotspot(outlet, 'Sketchy wall outlet: poke it', () => {
    const now = performance.now();
    if (now - lastBig < 900) return; // debounce
    lastBig = now;

    if (prefersReducedMotion()) {
      // No flashing: show the spark, still, for a moment.
      play(spark, [{ opacity: 1, transform: 'scale(1.6)' }], { duration: 0, fill: 'forwards' });
      setTimeout(() => play(spark, [{ opacity: 0 }], { duration: 0 }), 700);
      return;
    }
    spark.animate(
      SPARK_FRAMES.map((f) => ({
        ...f,
        transform: String(f.transform).replace(/scale\(([\d.]+)\)/, (_, s) => `scale(${s * 2})`),
      })),
      { duration: 520, easing: 'linear' },
    );
    flicker.animate(
      [
        { opacity: 0 },
        { opacity: 0.55, offset: 0.1 },
        { opacity: 0.1, offset: 0.25 },
        { opacity: 0.45, offset: 0.4 },
        { opacity: 0, offset: 0.55 },
        { opacity: 0.3, offset: 0.7 },
        { opacity: 0 },
      ],
      { duration: 600, easing: 'steps(1, end)' },
    );
    window.setTimeout(ignite, 300);
  });
}

/** A few grey smoke puffs that rise, swell and fade from the fire. */
function puff(layer: SVGGElement, count: number): void {
  for (let i = 0; i < count; i++) {
    const c = document.createElementNS(SVG_NS, 'circle');
    c.setAttribute('cx', String(FIRE_BASE.x + between(-10, 10)));
    c.setAttribute('cy', String(FIRE_BASE.y + between(-14, 4)));
    c.setAttribute('r', String(between(4, 7)));
    c.setAttribute('fill', i % 2 ? '#8a8580' : '#b5b0aa');
    c.setAttribute('class', 'smoke-puff');
    layer.append(c);
    play(
      c,
      [
        { transform: 'translate(0px, 0px) scale(0.6)', opacity: 0.8 },
        {
          transform: `translate(${between(-12, 12)}px, ${between(-46, -28)}px) scale(${between(2, 3)})`,
          opacity: 0,
        },
      ],
      { duration: between(800, 1300), delay: i * 60, easing: 'ease-out' },
    ).finished.then(() => c.remove());
  }
}
