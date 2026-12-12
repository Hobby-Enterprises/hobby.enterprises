// Day and night in the two windows. The sky starts at the visitor's own time of day, then
// runs fast: a whole day passes in DAY_SECONDS, so night turns to day in about 5 minutes.
// Add ?hour=14 to the URL to start at a given hour (handy for checking how it looks).
import { ID, sceneEl } from './ids';

const DAY_SECONDS = 600;

type Rgb = [number, number, number];
const hex = (h: string): Rgb => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as Rgb;
const mix = (a: Rgb, b: Rgb, t: number): string =>
  `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`;

// Sky colors (top, middle, bottom) and how dark it is (0 day .. 1 night) at each hour.
const KEYS: { h: number; sky: [string, string, string]; hills: string; night: number }[] = [
  { h: 0, sky: ['#070b1e', '#111a3a', '#1c2850'], hills: '#0c1020', night: 1 },
  { h: 5, sky: ['#0d1432', '#1f2650', '#3a3466'], hills: '#0e1226', night: 0.9 },
  { h: 6.5, sky: ['#3d5c96', '#c98a8a', '#f6a35c'], hills: '#1d2433', night: 0.4 },
  { h: 8, sky: ['#6fa3dd', '#a9cbea', '#cfe3f3'], hills: '#3d5a52', night: 0 },
  { h: 17, sky: ['#5f95d4', '#a6c6e6', '#dcd9c8'], hills: '#3d5a52', night: 0 },
  { h: 18.5, sky: ['#27325e', '#7a4f7a', '#f08a4b'], hills: '#1d2433', night: 0.45 },
  { h: 20, sky: ['#0b1128', '#18214a', '#2a2f5a'], hills: '#0c1020', night: 0.95 },
  { h: 24, sky: ['#070b1e', '#111a3a', '#1c2850'], hills: '#0c1020', night: 1 },
];

// The sun is up 6-19, the moon 19-6. Each rises at the left of the side window and sets at
// the right, behind the hills.
const SUN_UP = 6;
const SUN_DOWN = 19;

function arc(el: SVGCircleElement, p: number): void {
  const visible = p > 0 && p < 1;
  el.style.display = visible ? '' : 'none';
  if (!visible) return;
  el.setAttribute('cx', (1130 + p * 180).toFixed(1));
  el.setAttribute('cy', (430 - Math.sin(Math.PI * p) * 250).toFixed(1));
}

function paint(hour: number): void {
  const i = KEYS.findIndex((k) => k.h > hour);
  const a = KEYS[i - 1];
  const b = KEYS[i];
  const t = (hour - a.h) / (b.h - a.h);

  const stops = sceneEl(ID.daySky).querySelectorAll('stop');
  stops.forEach((s, n) => s.setAttribute('stop-color', mix(hex(a.sky[n]), hex(b.sky[n]), t)));
  sceneEl(ID.skyHills).setAttribute('fill', mix(hex(a.hills), hex(b.hills), t));

  const night = a.night + (b.night - a.night) * t;
  sceneEl(ID.skyStars).setAttribute('opacity', Math.max(0, night * 1.4 - 0.4).toFixed(2));
  sceneEl(ID.yardNight).setAttribute('opacity', (night * 0.6).toFixed(2));
  sceneEl(ID.lampLight).setAttribute('opacity', (0.6 + night * 0.4).toFixed(2));

  arc(sceneEl<SVGCircleElement>(ID.skySun), (hour - SUN_UP) / (SUN_DOWN - SUN_UP));
  const moonHour = hour < SUN_UP ? hour + 24 : hour;
  arc(sceneEl<SVGCircleElement>(ID.skyMoon), (moonHour - SUN_DOWN) / (24 - SUN_DOWN + SUN_UP));
}

export function initDayNight(): void {
  const param = new URLSearchParams(location.search).get('hour');
  const asked = param === null ? NaN : Number(param);
  const now = new Date();
  const startHour = asked >= 0 && asked < 24 ? asked : now.getHours() + now.getMinutes() / 60;
  const started = performance.now();
  const tick = () => {
    const elapsed = (performance.now() - started) / 1000;
    paint((startHour + (elapsed / DAY_SECONDS) * 24) % 24);
  };
  tick();
  setInterval(tick, 250);
}
