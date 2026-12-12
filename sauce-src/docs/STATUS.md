# Status

Last updated 2026-12-08. The full plan is in `HOBBY_SITE_PLAN.md` (§10 phases, §13 open questions).

## Done

| Phase          | What                                                                                                                                                |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0 Scaffold     | Vite + TypeScript, Docker or local Node, Playwright, ESLint/Prettier, README                                                                        |
| 1 Static scene | Room SVG: v15 mock-up as the phone column, full room on desktop, WebP images                                                                        |
| 2 Idle life    | Dog breathing/tilts, outlet sparks, "press start" blink, chili bob, PC LED; reduce-motion setting deliberately ignored (owner's choice, 2026-12-09) |
| 3 Chaos        | Fridge knocks Hobby bottles onto the carpet (plan Q11 default), spills, clean-up                                                                    |
| 4 Content      | Hobbypedia overlay with potluck sign-up link, Hobby Games placeholder, sauce cards, boring.html, keyboard access, axe clean                         |

27 tests pass (`docker compose run --rm test`). JS is about 10 KB gzipped.

- Hint box is bigger, glows, and bounces three times on load. A framed "Buy Sauce" poster (cart icon) on the left wall opens the shop page.

## Waiting on the owner

- Where the wall-paneling and beige-PC photos came from (before launch)
- Who will host it, and whether to push to a GitHub repo
- Check the potluck Google Sheet's sharing settings before the site is public

## Next (Phase 5)

1. Link-preview tags (Open Graph image + description), for sharing before the Dec 12 party
2. Sound effects, off by default, with a speaker toggle
3. Hobby Games mini game (catch the falling peppers)
4. Party flyer on the wall (optional)
5. Stretch: the dog licks a spilled puddle

## Changed from the plan

- TypeScript pinned to 6.0 (typescript-eslint doesn't support 7 yet)
- Dog idles move the whole photo (no separate eyes/ears/tail to animate)
- Scene root is `role="group"`, not `role="img"`, so its buttons stay visible to screen readers
- "boring version" link is top-right, off the floor
- Sauce content (2026-12-09): descriptions and heat (1-5 chilies) from Hobbypedia; real 2026 labels, bottle and cap colors
  from the Hobby label archive (art/labels/). Cards show the whole label; scene bottles show its mascot box
- Dirt the dog (2026-12-09): second photo (art/dirt-smile.png, cut out and color-matched) for smile/pant; drawn tail
- Fallen bottles 1.4x and floppies 2.5x their original size
- Window behind the desk (2026-12-09): right edge of phone screens, with an animated GIF of the Wacky Wavy Man
  cut out of the owner's video (art/wacky-wavy-full.gif; the 40 MB video isn't kept in the repo)
- Wall frames (desktop only): the owner's buck photo and fish photo replace the drawn deer and fish
- Outlet fire (2026-12-09): poking the outlet lights drawn flames that grow toward the desk; three taps put them out
  (smoke, scorch). Hint now says "Tap around the room!" / "The fridge, the dog, the outlet…"
- Hobby Games (2026-12-09): the monitor's games screen opens an arcade landing page linking to Toad's Whack-A-Vole and
  Pepper Patrol on hobby.enterprises (full URLs, new tab). Card pictures in art/games/

## Shop page (shop.html), started 2026-12-09

- Product grid (bundles, 2026 sauces, "From the Vault" older batches), product pages with size and quantity, a cart saved in the browser, and a "checkout" that says to DM the order to @hobbyhotsauce on Instagram (Copy my order and Open Instagram buttons), then a Pay with Venmo button (@hobbyHotSauce). No payments on the site.
- Prices, sizes and the six kits come from the owner's inventory spreadsheet ("26 Sauce Inventory" tab), entered by hand in `src/data/shop.ts`. Stock counts are not published: sizes with fewer than 20 bottles are `limited: true` and show "Hurry! Limited quantities available". Update the flags when stock changes.
- 2026 sizes in sauces.json now match the sheet (5 oz / 8 oz, not 4.5 oz).
- Product photos: 3D renders of the real bottles (caps and labels) captured from the Hobby label archive's bottle shelf (hobby-archive-c4z.pages.dev), background removed. Sources in art/bottles/. Shit My Ass '24 is the owner's own photo (2026-12-09), background removed.
- Confirmed (2026-12-09): the name is "Juice 4 You" (Griff fixed it on the live site); kits do not say "Hurry"; Vole 8 oz is $10. Still to confirm: the short descriptions written for the older sauces.
- Small framed Venmo on the wall, left of the sign, links to https://venmo.com/u/hobbyHotSauce (a plain link, so phones with the app open it).
- Phone on a charging stand on the desk (left of the keyboard): the screen is the Instagram logo and links to https://www.instagram.com/hobbyhotsauce/. A plain web link, so phones with the app open the app.

## Feedback round, 2026-12-09

- Layout: on screens wider than the room (16:9 monitors, landscape phones) the room is sized to the window's height and centered, so the sign and frames are never cut off. Windows shorter than 480 px scroll. Portrait phones are unchanged (`src/styles/scene.css`)
- The shop footer no longer links to the plain version (it has no shop)
- Day and night: both windows start at the visitor's local time and run fast, a full day every 10 minutes (`src/scene/daynight.ts`). `?hour=14` in the URL starts at a given hour
- Whack-A-Vole doesn't load on phones. Our link is fine; the game page is Griff's, so the owner will raise it with him
- The site moves to the root of hobby.enterprises (PR #9). Built files go in `sauce-assets/` (not `assets/`) so they sit beside that site's own `assets/` folder. The old /sauce/ pages redirect to the root

## Bottles and lineups, 2026-12-10

- 8 oz comes in a swing-top bottle, 5 oz in a woozy. The 8 oz pictures (`*-8oz.webp`) are mock-ups: the owner's photo of an empty swing top (art/bottles/swing-top-empty.png), filled with the sauce color and wrapped in the real label by `scripts/py/swing_top_bottles.py`. The woozy pictures are 3D renders from Daniel's label archive
- Sauces that come in both sizes show both bottles; the chosen size comes to the front on the sauce page. Bottles are drawn at their real relative size (`SWING`/`WOOZY` in src/shop/main.ts)
- Lineups: Big for Sauceaholics ($42, 8 oz where there is one, free SMA), Modest ($34, small where there is one, free SMA), No Flip ($25, the old 5 oz Core Sampler renamed: no swing tops, so no Vole)
