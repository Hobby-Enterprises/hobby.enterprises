// Pure fun: the beige PC ejects floppies, the keyboard types, the mouse jiggles.
import { ID, sceneEl } from '../scene/ids';
import { between, play } from '../util/random';
import { makeHotspot } from './hotspot';

const SVG_NS = 'http://www.w3.org/2000/svg';
const MAX_FLOPPIES = 4;
// The floppy slot on the PC photo, in #column-front coordinates.
const SLOT = { x: 66, y: 530 };

export function initDesk(): void {
  const pc = sceneEl(ID.pc);
  const floppies = sceneEl(ID.pcFloppies);
  makeHotspot(pc, 'Beige computer tower: eject a floppy', () => {
    if (floppies.childElementCount >= MAX_FLOPPIES) {
      wiggle(pc, 2);
      return;
    }
    ejectFloppy(floppies);
  });

  makeHotspot(sceneEl(ID.keyboard), 'Keyboard: type something', () => {
    const kb = sceneEl(ID.keyboard).querySelector('image')!;
    play(
      kb,
      [0, 1.2, 0, 0.8, 0, 1.4, 0].map((y) => ({ transform: `translateY(${y}px)` })),
      { duration: 450, fill: 'none' },
    );
  });

  makeHotspot(sceneEl(ID.mouse), 'Mouse: jiggle it', () => {
    wiggle(sceneEl(ID.mouse).querySelector('image')!, 3);
  });
}

/** Removes every ejected floppy (part of "clean up"). */
export function clearFloppies(): void {
  sceneEl(ID.pcFloppies).replaceChildren();
}

function ejectFloppy(layer: SVGGElement): void {
  const n = layer.childElementCount;
  const g = document.createElementNS(SVG_NS, 'g');
  g.setAttribute('transform', `translate(${SLOT.x} ${SLOT.y})`);
  g.setAttribute('class', 'floppy');
  const colors = ['#1f3b73', '#222', '#b0302a', '#2f6d3a'];
  // A 3.5" disk, drawn centred on (0, 0), 40 units square.
  g.innerHTML = `
    <g>
      <rect x="-20" y="-20" width="40" height="40" rx="2.5" fill="${colors[n % colors.length]}"/>
      <rect x="-10" y="-20" width="20" height="14" fill="#c9ccd1"/>
      <rect x="-4" y="-19" width="5" height="11" fill="#6b6f75"/>
      <rect x="-14" y="1" width="28" height="17" fill="#f3f0e6"/>
      <rect x="-11.5" y="5" width="23" height="1.2" fill="#9aa3b5"/>
      <rect x="-11.5" y="10" width="16" height="1.2" fill="#9aa3b5"/>
    </g>`;
  layer.append(g);

  const landX = between(-22, 30);
  const landY = 612 - SLOT.y + between(0, 18);
  const spin = between(-200, 200);
  play(
    g.firstElementChild!,
    [
      { transform: 'translate(0px, 0px) scale(0.2, 0.05) rotate(0deg)', opacity: 0 },
      { transform: 'translate(0px, 4px) scale(0.9, 0.9) rotate(0deg)', opacity: 1, offset: 0.25 },
      {
        transform: `translate(${landX * 0.5}px, -6px) scale(1, 1) rotate(${spin * 0.5}deg)`,
        offset: 0.5,
        easing: 'ease-in',
      },
      { transform: `translate(${landX}px, ${landY}px) scale(1, 0.55) rotate(${spin}deg)` },
    ],
    { duration: 850, easing: 'linear' },
  );
}

function wiggle(el: Element, px: number): void {
  play(
    el,
    [0, -px, px, -px * 0.6, px * 0.6, 0].map((x) => ({ transform: `translateX(${x}px)` })),
    { duration: 360, fill: 'none' },
  );
}
