# Hobby Hot Sauce website

A static, mobile-first site for Hobby Hot Sauce. The homepage is one interactive scene: a messy
home office where the desk, monitor, fridge, dog and outlet are the navigation.

- The full spec and phase plan are in [`docs/HOBBY_SITE_PLAN.md`](docs/HOBBY_SITE_PLAN.md).
- The current design mock-up is in `docs/preview-v15.png`.
- Built with Vite and vanilla TypeScript. No framework, no backend.

## Hosting

This folder is the source of the sauce site at the top of https://www.hobby.enterprises. **Edit
these files, never the built files at the top of the repo.** On every pull request GitHub Actions
(`.github/workflows/pages.yml`) lints, builds and tests it; on every push to `main` it builds the
site and publishes the whole of hobby.enterprises (this build plus the rest of the repo) to
GitHub Pages.

Elsewhere, `npm run build` writes a plain static folder, `dist/`. Upload its contents to any
static host: Netlify, Cloudflare Pages, GitHub Pages, S3, or the `public_html` folder of an
existing web host.

- **No server-side code, no database, no environment variables.**
- **Asset paths are relative** (`base: './'` in `vite.config.ts`), so the site works at a domain
  root or in a subfolder (e.g. `example.com/hobby/`) without changes.
- There are two pages: `index.html` (the scene) and `boring.html` (a plain-text version for
  screen readers, search engines and people in a hurry).

## Working on it

You need **either** Node.js 22+ **or** Docker. Both give the same result.

| Task                       | With Node installed                                           | With Docker only                                            |
| -------------------------- | ------------------------------------------------------------- | ----------------------------------------------------------- |
| Install dependencies       | `npm install`                                                 | `docker compose run --rm node npm install`                  |
| Dev server (live reload)   | `npm run dev` → http://localhost:5173                         | `docker compose up dev` → http://localhost:5173             |
| Production build → `dist/` | `npm run build`                                               | `docker compose run --rm node npm run build`                |
| Preview the build          | `npm run preview` → http://localhost:4173                     | `docker compose run --rm -p 4173:4173 node npm run preview` |
| Smoke test + screenshots   | `npx playwright install chromium`, then `npx playwright test` | `docker compose run --rm test`                              |
| Lint / format              | `npm run lint` / `npm run format`                             | `docker compose run --rm node npm run lint`                 |

To add or change a photo: put the original in `art/`, add a line for it in
`scripts/optimize-images.mjs`, run `npm run images`, and commit both.

Smoothness check (opt-in, timing varies by machine): `PERF=1 npx playwright test tests/perf.spec.ts`,
or `docker compose run --rm -e PERF=1 test npx playwright test tests/perf.spec.ts`.

## What's interactive

| Tap                             | What happens                                                            |
| ------------------------------- | ----------------------------------------------------------------------- |
| Monitor, left half              | Hobbypedia overlay: party details, potluck sign-up link, full-size page |
| Monitor, right half             | Hobby Games "insert coin" placeholder                                   |
| Fridge                          | Knocks one Hobby bottle onto the carpet, where it spills                |
| A spilled bottle                | Opens that sauce's card                                                 |
| Doormat ("Clean up this mess.") | Puts everything back                                                    |
| Outlet                          | Big spark, lights flicker                                               |
| Dog                             | Hop and a heart                                                         |
| Beige PC                        | Ejects a floppy                                                         |
| Keyboard / mouse                | Types / jiggles                                                         |

Sauce content lives in `src/data/sauces.json`; party details in `src/data/party.ts`. Both the
scene and the plain `boring.html` read from them. Animations play even when the visitor's
"reduce motion" setting is on (the owner's choice; see `HONOR_REDUCED_MOTION` in
`src/util/random.ts`).

Screenshots for each target phone/tablet/desktop size go to `tests/__shots__/` (git-ignored).

If you change the `@playwright/test` version in `package.json`, change the image tag in
`compose.yaml` to match.

## Layout

```
index.html            page shell (the scene is injected into <main id="stage">)
boring.html           plain-HTML version
art/                  original photos (not shipped)
public/sauce-assets/        web-sized WebP copies made from art/ by `npm run images`
scripts/              build helpers (image optimisation)
src/main.ts           entry point
src/scene/            the room SVG and its element ids
src/interactions/     per-object behaviour (fridge, dog, outlet, monitor)
src/ui/               overlays (sauce card, Hobbypedia, Hobby Games)
src/data/sauces.json  sauce content
tests/                Playwright smoke test and screenshot capture
docs/                 plan and design references (not shipped)
```

## Content rules

- Sauce descriptions, heat levels and prices come from the owner only. Until they arrive, the
  site shows `[OWNER TO PROVIDE]`. Don't invent them.
- Photos are the owner's own or freely licensed. Download into `public/sauce-assets/`; never hotlink.
- Before launch, confirm where the wall-paneling and beige-PC photos came from (see the plan, §6).
