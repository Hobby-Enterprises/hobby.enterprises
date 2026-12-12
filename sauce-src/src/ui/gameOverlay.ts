import { createOverlay, type Overlay } from './dialog';

let overlay: Overlay | null = null;

interface Game {
  title: string;
  blurb: string;
  note?: string;
  url: string;
  image: string;
  width: number;
  height: number;
}

// Hobby Entertainment Studios' games, hosted on hobby.enterprises. Full URLs, so the links work
// wherever this site is hosted.
const GAMES: Game[] = [
  {
    title: "Toad's Whack-A-Vole",
    blurb: 'Voles are raiding the pepper patch. Whack them before they get away.',
    url: 'https://www.hobby.enterprises/games/whackavole/',
    image: './sauce-assets/games/whackavole.webp',
    width: 640,
    height: 400,
  },
  {
    title: 'Pepper Patrol',
    blurb:
      'You are a wacky waving inflatable tube man guarding the pepper patch. Flail to scare off the deer, voles and raccoons.',
    note: 'Multiplayer. Best on a computer: uses the keyboard.',
    url: 'https://www.hobby.enterprises/games/pepperpatrol/',
    image: './sauce-assets/games/pepperpatrol.webp',
    width: 640,
    height: 336,
  },
];

/** Hobby Games: a little arcade landing page linking to the real games. */
export function openGameOverlay(): void {
  overlay ??= build();
  overlay.open();
}

function build(): Overlay {
  const o = createOverlay({ id: 'games', title: 'Hobby Games', className: 'games' });
  o.body.innerHTML = `
    <div class="arcade">
      <p class="arcade-blink">SELECT GAME</p>
      <ul class="game-list">
        ${GAMES.map(
          (g) => `
          <li class="game-card">
            <a href="${g.url}" target="_blank" rel="noopener">
              <img src="${g.image}" alt="" width="${g.width}" height="${g.height}" loading="lazy" />
              <span class="game-title">${g.title}</span>
            </a>
            <p class="game-blurb">${g.blurb}</p>
            ${g.note ? `<p class="game-note">${g.note}</p>` : ''}
            <a class="game-play" href="${g.url}" target="_blank" rel="noopener"
              >PLAY<span class="sr-only"> ${g.title} (opens in a new tab)</span> ▶</a
            >
          </li>`,
        ).join('')}
      </ul>
      <p class="arcade-small">
        © HOBBY ENTERTAINMENT STUDIOS ·
        <a href="https://www.hobby.enterprises/games/" target="_blank" rel="noopener">ALL GAMES</a>
      </p>
    </div>`;
  return o;
}
