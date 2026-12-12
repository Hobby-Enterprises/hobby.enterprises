// Every room.svg id that code touches. Use these instead of string literals, so renaming an
// element in the SVG only means changing it here.
export const ID = {
  wallMobile: 'wall-mobile',
  wallDesktop: 'wall-desktop',
  sign: 'sign',
  outlet: 'outlet',
  outletSpark: 'outlet-spark',
  outletScorch: 'outlet-scorch',
  outletFire: 'outlet-fire',
  fireSmoke: 'fire-smoke',
  monitor: 'monitor',
  monitorWiki: 'monitor-wiki',
  monitorGames: 'monitor-games',
  gamesChili: 'games-chili',
  gamesPressStart: 'games-press-start',
  keyboard: 'keyboard',
  mouse: 'mouse',
  headphones: 'headphones',
  pc: 'pc',
  pcLed: 'pc-led',
  pcFloppies: 'pc-floppies',
  dog: 'dog',
  dogBody: 'dog-body',
  dogCalm: 'dog-calm',
  dogHappy: 'dog-happy',
  dogTail: 'dog-tail',
  dogHearts: 'dog-hearts',
  puddles: 'puddles',
  floorBottles: 'floor-bottles',
  fridge: 'fridge',
  fx: 'fx',
  hint: 'hint',
  hintText: 'hint-text',
  hintSub: 'hint-sub',
  shopFrame: 'shop-frame',
  phone: 'phone',
  venmo: 'venmo',
  lightsFlicker: 'lights-flicker',
  daySky: 'day-sky',
  skySun: 'sky-sun',
  skyMoon: 'sky-moon',
  skyStars: 'sky-stars',
  skyHills: 'sky-hills',
  yardNight: 'yard-night',
  lampLight: 'lamp-light',
} as const;

export type SceneId = (typeof ID)[keyof typeof ID];

export function sceneEl<T extends SVGElement = SVGGElement>(id: SceneId): T {
  const el = document.getElementById(id);
  if (!el) throw new Error(`room.svg is missing #${id}`);
  return el as unknown as T;
}
