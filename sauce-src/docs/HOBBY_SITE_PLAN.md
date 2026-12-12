# Hobby Hot Sauce — "Messy Office" Website: Build Plan

> **For the Claude Code agent reading this:** This is the spec and plan for a silly, interactive, mobile-first website for Hobby Hot Sauce (a small-batch hot sauce made once a year by the owner). Build it in phases (§10). Work through one phase at a time, commit at the end of each, and check your work with screenshots (§11) before you report it done. If something here is unclear, check **§13 Open questions**. Each question has a default to use until the owner answers it. Don't stop to ask. A drawn reference of the mobile view is in `reference-preview.svg`, next to this file.

---

## 1. Concept

The whole homepage is **one illustrated scene**: a cluttered home office with wood-paneled walls and shaggy green carpet. Its parts are what you click on.

- A **standing desk** holds a monitor, a keyboard, a mouse, a desk lamp, clutter, and **bottles of sauce**.
- The **monitor is split in half**: the left half looks like **Wikipedia**, the right half looks like **"Hobby Games"** (a retro game screen). Both halves are clickable.
- **Tap a sauce bottle on the desk** → it tips over, sauce spills, and it **knocks other stuff off the desk**.
- **Under the desk, in thirds:**
  1. **Left:** a mini fridge sitting on the floor, **door open**, full of our sauces (on the shelves and in the door).
  2. **Middle:** a **dog** with idle animations (blinks, pants, scratches its ear, wags), and a **gaming PC with glowing RGB lights** behind it.
  3. **Right:** **cable-management nightmare**. A **wall outlet that sparks** every now and then, and daisy-chained power strips.
- **Desktop only:** the same scene widens into the full room. Framed **deer** and **fish** pictures, a **trash can**, a **messy unmade bed**, a **lamp**, more paneling and carpet. Only the center column is interactive. The rest is set dressing.

Tone: funny and lived-in, made by hand. It should feel like the owner's actual room, not a corporate template.

## 2. Goals and non-goals

**Goals**
- Mobile-first: the main experience is a portrait phone (390×844 is the reference).
- Every interaction feels physical and funny. 60fps on a mid-range phone.
- A static site (HTML/CSS/JS only) that can be hosted anywhere later.
- Testable on the owner's home server ("shrek") from his phone and PC over the home network.
- A plain, accessible "boring version" of the content exists for screen readers, SEO and people who just want the info.

**Non-goals (for now)**
- Checkout and payments (see §13, Q2).
- CMS, accounts, backend, database.
- Native app.

## 3. Tech stack

| Concern | Choice | Why |
|---|---|---|
| Build tool | **Vite** (latest) | Fast dev server, `--host` for LAN testing, outputs a static `dist/` folder |
| Language | **Vanilla TypeScript**, no framework | The site is one scene plus a few overlays. A framework adds weight without helping. |
| Scene | **One hand-authored inline SVG**, imported with `?raw` and injected at load | Crisp at any size, easy to animate by `id`, tiny file size |
| Idle loops | **CSS keyframes** (transform/opacity only) | Cheap, run on the compositor |
| Interactions | **Web Animations API** (`element.animate`) with hand-choreographed sequences | Deterministic and tweakable. No physics engine to fight with. |
| Optional later | Matter.js for the knock-over physics, *only if* the hand-choreographed version feels stiff | Keep it out unless it's needed |
| Overlays (sauce cards, wiki page, game) | Plain HTML/CSS `<dialog>` elements over the SVG | Accessible, can hold selectable text |
| Tests and screenshots | **Playwright** (Chromium) | Lets the agent see its own work at phone and desktop sizes |
| Lint/format | ESLint + Prettier (defaults) | |

No other runtime dependencies without a reason written in the commit message.

## 4. Prerequisites (on shrek, the home server)

Shrek is assumed to be the always-on **Debian ThinkPad** the owner SSHes into from his Windows PC (see Q1). The agent checks these and installs what's missing:

```bash
node -v          # need Node 20 LTS or newer; if missing, install via NodeSource or nvm
npm -v
git --version
hostname -I      # note the LAN IP for testing from phone/PC
sudo ufw status  # if active: sudo ufw allow 5173/tcp && sudo ufw allow 4173/tcp
```

Optional, nice to have:
- `avahi-daemon` installed and running, so `http://shrek.local:5173` works on the LAN rather than an IP address.
- Playwright's Chromium and its system libraries: `npx playwright install --with-deps chromium` (needs sudo; about 300 MB).

**From the owner (the agent uses placeholders until these arrive):**
- Sauce details (§7). Label artwork files if he wants the real labels on the bottles.
- A reference photo or description of the dog (Q4).
- A GitHub repo URL, if he wants it pushed somewhere.

## 5. Project layout

```
hobby-hot-sauce-site/
├─ index.html                 # shell: <main id="stage">, <noscript> + boring-version link
├─ boring.html                # plain-HTML version: sauces, party info, contact
├─ public/
│  └─ assets/labels/          # owner's label art (png/svg), optional
├─ src/
│  ├─ main.ts                 # boots scene, wires interactions, handles resize
│  ├─ scene/room.svg          # THE scene (single SVG, ids on every interactive group)
│  ├─ scene/ids.ts            # typed constants for every SVG id used in code
│  ├─ interactions/
│  │  ├─ bottles.ts           # tip / spill / knock-over choreography + reset
│  │  ├─ monitor.ts           # wiki + games halves
│  │  ├─ fridge.ts            # open sauce cards
│  │  ├─ dog.ts               # idle scheduler + tap reaction
│  │  └─ outlet.ts            # random sparks, tap = big spark + lights flicker
│  ├─ ui/
│  │  ├─ sauceCard.ts         # <dialog> bottom sheet for a sauce
│  │  ├─ wikiPage.ts          # parody wiki overlay
│  │  └─ gameOverlay.ts       # Hobby Games overlay (placeholder first)
│  ├─ data/sauces.json        # content (see §7)
│  ├─ styles/
│  │  ├─ base.css
│  │  ├─ scene.css            # idle keyframes, reduced-motion overrides
│  │  └─ overlays.css
│  └─ util/random.ts          # jittered intervals for idle animations
├─ tests/
│  ├─ screenshots.spec.ts     # captures phone/tablet/desktop shots into tests/__shots__/
│  └─ smoke.spec.ts           # loads page, taps each interactive, asserts no console errors
├─ CLAUDE.md                  # conventions for future agent sessions (agent writes this in phase 0)
├─ reference-preview.svg      # the original concept drawing (do not ship)
└─ package.json
```

## 6. The scene: layout spec

### 6.1 One SVG, cropped by the viewport

- `room.svg` uses **`viewBox="0 0 1440 900"`**. That is the full room, as drawn for desktop.
- The root `<svg>` fills the viewport (`width:100vw; height:100svh`) with **`preserveAspectRatio="xMidYMax slice"`**.
  - On a portrait phone the browser scales the room to the screen's height, so only the center column is visible (about 400 units wide).
  - On desktop the whole room is visible.
- **The interactive safe column is x 520–920** (400 units wide, centered). Everything clickable lives inside it. Everything outside it is decoration.
- Check at the narrowest target (a 360×800 phone) that the safe column isn't cropped. If it is, narrow the column instead of adding a separate mobile layout.
- The scene is a single screen: **no page scroll** on the homepage.

### 6.2 Layers, back to front (each a `<g id="…">`)

1. `wall`: a **photo of dark-stained 1970s grooved wood paneling** supplied by the owner (`woodpanel.jpg`; he says he can use it; record where it came from before launch).
   - `public/assets/wall-paneling.jpg` is the mobile crop: the clean wall above the chair in the photo, 608×960 px of the original, upscaled to 1140×1800.
   - `wall-paneling-full.jpg` is the whole wall down to the baseboard, about 1443×1505, for the wide desktop room. A green armchair sits in its lower left, so place the desk over it or crop around it.
   - Place it as an SVG `<image>` with a dark gradient over it: about 18% at the top, about 5% in the middle, about 50% at the floor.
   - `wall-paneling-cabin.jpg` (cut from the owner's cabin photo) is the earlier option; keep it as a fallback.
2. `room-decor` *(outside the safe column, desktop only)*: `frame-deer`, `frame-fish`, `bed` (messy, unmade), `trash-can` (overflowing), `floor-lamp`, extra cable runs. Optional `party-flyer` pinned to the wall (see §8).
3. `sign`: "Hobby Hot Sauce" wooden or neon-ish sign on the wall above the monitor
4. `outlet` + `cables-back`: behind the under-desk area
5. `desk-frame`: standing-desk legs and crossbar. Height display ("42.5").
6. `monitor` with two children: `monitor-wiki` (left half) and `monitor-games` (right half)
7. `desk-top`: surface and front edge
8. `desk-items`: `lamp`, `keyboard` (RGB underglow), `mouse`, `pen-cup`, `crumpled-paper-*`, `coffee-mug`, `sticky-notes`, plus `bottle-<slug>` for each desk bottle
9. Under-desk thirds:
   - `fridge` with `fridge-door` (open, swung left), `fridge-shelf-*`, `fridge-bottle-<slug>-<n>` (on shelves and in the door), a few dark-red soda cans
   - `pc`: tower with a glass panel, `pc-fan-*` and `pc-rgb-strip`
   - `dog`: `dog-body`, `dog-head`, `dog-eyes`, `dog-tongue`, `dog-ear-l`, `dog-ear-r`, `dog-leg-hind` (for scratching), `dog-tail`
   - `power-strips` + `cables-front` (the spaghetti in front)
10. `carpet`: shaggy green, a tuft line overlapping the bases of the objects so they sit "in" the shag
11. `fx`: spill puddles, drips, falling debris, sparks (all start hidden)

### 6.3 Art direction

- **Direction (latest): use real photos wherever possible, not drawings.** Each object is a background-removed photo cutout (a transparent PNG/WebP) placed in the SVG scene with `<image>`. Use drawn SVG only as a stand-in until a photo exists, or for effects (spills, sparks, RGB glow).
  - Done:
    - The wall (`wall-paneling.jpg`) and **the owner's dog** (`dog-cutout.png`, cut from his own photo).
    - **The mini fridge** (`fridge-cutout.png`): the owner's photo of a real open mini fridge packed with hot sauces, door open to the right.
      - Perspective-corrected so the fridge's front is a flat rectangle, back against the wall. The door swings out toward the viewer and off the right edge of the screen.
      - The owner has OK'd showing the store-bought sauce labels as they are; don't blur or cover them.
      - There are no drawn placeholder bottles over it any more.
    - **The computer** (`pc-cutout.png`): a beige 1990s tower from a photo the owner supplied. The joke is that the "gaming PC" is a beige office box.
      - Brand marks (NEC, ValueStar, Intel sticker) are painted out.
      - **No glow behind it** (the owner asked for it removed). Show the tower plain.
      - The owner should confirm where the photo came from before launch.
    - **The carpet** (`carpet-shag.jpg`): green shag cropped from a 1970s basement photo the owner supplied, with a thin shadow where it meets the wall. It replaces the drawn carpet.
    - The **baseboard heater and the power strip are removed**.
    - **Floor placement:** the dog sits forward on the carpet (paws around y 626), the tower PC is pulled slightly forward (around y 612), and the fridge sits around y 618. Each has a soft contact shadow.
    - **Removed at the owner's request:** the sauce bottles on the desk (including the tipped, spilling one), the desk lamp, the HOBBY cap, the water bottle and the sticky notes. The desk now holds only the monitor on its box, the keyboard and the mouse on its mat. Ignore the earlier mentions of these items in §1, §6.2 and §8. The bottle-spill interaction needs a new home (see Q11).
    - **Desk:** the owner prefers the **drawn plywood standing desk** (top surface, layered front edge, black frame), so it stays drawn. The all-in-one `desk-top-cutout.png` was tried and rejected.
    - **On the desk:** three separate photo cutouts from one owner-supplied product photo, each with a soft contact shadow:
      - `monitor-cutout.png`: a black monitor on a pole mount, with the clamp at the back of the desk. The HDMI logo is painted out.
      - `keyboard-cutout.png`
      - `mouse-cutout.png`
    - The Wikipedia / Hobby Games split sits on the monitor photo's screen area. Its final versions should be screenshots.
    - **End goal (owner, 2026-12-07): an image-only website.** Every visible object should be a cut-out photo. Things still drawn and due for replacement (except the desk, which the owner wants kept drawn): the cables, the outlet and its sparks, the headphones, the sign, and the doormat hint. Effects (sparks, spills) can stay as animated overlays.
    - The standing desk's height display ("42.5") is **removed**.
    - **Monitor widened.** The monitor cutout is stretched horizontally (about 1.5×) so each half of the screen is roughly 4:3.
    - **The left half of the screen is the owner's real "Hobbypedia" page** (`hobbypedia-screen.png`, a Wikipedia-style parody about the **Hobby Party**).
      - It covers the date (**December 12, 2026**), the place (**Hobby HQ, Glen Arm, Maryland**), the 1 PM potluck, the new sauce **Tube Man**, and a QR code for the sign-up spreadsheet.
      - Tapping it opens that page full-size in an overlay, which is what the wiki overlay (§8) should show. Keep the QR code scannable at full size.
      - The Hobby Games half is still the drawn placeholder.
    - See `preview-v15.png` / `preview-v15.svg` (current).
  - **Under-desk layout (updated):** gaming PC on the **left**, dog in the **middle**, open mini fridge on the **right**. The fridge sits slightly forward of the desk, on the carpet. Cables and the sparking outlet stay on the back wall above the fridge.
  - To do: sauce bottles (ideally photos of the real bottles), monitor, keyboard, cables and so on.
  - To cut out a photo: `pip install rembg onnxruntime`, then `rembg` with the `isnet-general-use` model. Add a soft contact shadow (a dark ellipse at about 40% opacity) under anything that sits on the floor or desk.
  - The dog cutout has no tail (it got lost against the doormat). If the "wag" idle needs one, ask the owner for another photo or draw a matching tail.
  - Only use photos the owner took, or ones with a free commercial license (Unsplash License, Pexels, CC0). Never hotlink; download into `public/assets/`.
- Previous version: **the wall is a real photo; everything else is a flat illustration.** Use chunky shapes and no gradients, except the light cone from the desk lamp, the RGB glow, and the shading over the wall photo. **`preview-v2.png` / `preview-v2.svg` is the current direction; build from it.** `reference-preview.svg` is the older all-drawn version.
- Match the owner's real room:
  - **Desk:** a black standing desk with a single column at each end, T-feet and a crossbar, and a light plywood top with the layers visible on the front edge.
  - **Floor and wall:** **green shag carpet** (the photo texture `carpet-shag.jpg`). White-trimmed windows (desktop room only).
- **Monitor style**, based on the owner's office photos:
  - A thin black bezel with a slightly thicker chin and a small grey logo bar (no real brand names).
  - A glossy round black base on a short neck, sitting on a **cardboard box riser** with a barcode.
  - A webcam clipped on top, and sticky notes stuck to the bezel edges.
- **Desk clutter:** a tall blue insulated water bottle (no brand), over-ear headphones hanging off the front edge of the desk, a green desk mat under the mouse, and the owner's black **HOBBY cap** hanging on the corner of the monitor.
- Palette: wood browns `#8b5a2b / #94622f / #5e3a17`; carpet `#557f2c / #6a9a38 / #3f6620`; sauce reds `#c62828 / #8e1b1b`; accent orange `#ff6a1f`.
- Each sauce has a signature bottle color (§7) used everywhere that sauce appears.
- Type: a characterful display face for the sign and headings (pick one Google Font, e.g. a chunky slab or hand-lettered face) and a readable sans for overlay text.

## 7. Content: `src/data/sauces.json`

```json
[
  { "slug": "tube-man", "name": "Tube Man Racha", "short": "TMR", "color": "#c62828",
    "heat": null, "description": "[OWNER TO PROVIDE]", "sizes": ["4.5 oz", "8 oz"], "label": null },
  { "slug": "vole", "name": "Vole 2X Spicy", "short": "Vole", "color": "#8e1b1b",
    "heat": null, "description": "[OWNER TO PROVIDE]", "sizes": ["4.5 oz", "8 oz"], "label": null },
  { "slug": "toad", "name": "Toad", "short": "Toad", "color": "#2f7d32",
    "heat": null, "description": "[OWNER TO PROVIDE]", "sizes": ["4.5 oz", "8 oz"], "label": null },
  { "slug": "oops", "name": "Oops", "short": "Oops", "color": "#ef7d1a",
    "heat": null, "description": "[OWNER TO PROVIDE]", "sizes": ["4.5 oz", "8 oz"], "label": null },
  { "slug": "j5", "name": "J5", "short": "J5", "color": "#6a3fa0",
    "heat": null, "description": "[OWNER TO PROVIDE]", "sizes": ["4.5 oz", "8 oz"], "label": null }
]
```

- The bottle colors above are placeholders the agent picked. Replace them with the real label colors once the art arrives.
- Never invent descriptions, heat levels or prices. Show `[OWNER TO PROVIDE]` visibly until real copy exists.
- When `label` is set to a file in `public/assets/labels/`, render that image on the bottle in place of the drawn label.

## 8. Interactions spec

| Object | Idle behaviour | On tap / click | Result |
|---|---|---|---|
| **Desk bottle** (`bottle-*`) | One bottle wobbles slightly | Tips over (rotate ≈90° with an overshoot bounce). Cap pops off. Puddle grows. Sauce drips over the desk edge onto the carpet. | **Knock-over chain:** each bottle has a hand-authored list of neighbors it hits (pen cup → pens scatter, crumpled paper rolls off, mug slides and falls, the next bottle wobbles or tips). Fallen items land on the carpet and stay there. |
| **Reset** | – | A roll of paper towels on the desk (or a "clean up" button, if that tests better) | Everything animates back into place |
| **Monitor – Wikipedia half** | Static | Opens the **wiki overlay** | Default: an in-site parody article, "Hobby Hot Sauce — From Hobbypedia, the free sauce-cyclopedia", with an infobox (founded, sauces, annual party). See Q3. |
| **Monitor – Hobby Games half** | "PRESS START" blinks; a pixel chili bobs | Opens the **game overlay** | Default: an "INSERT COIN / coming soon" screen. Phase 5 stretch: a tiny catch-the-falling-peppers game. See Q3. |
| **Fridge bottles** | Fridge light hums (subtle flicker) | Opens that sauce's **sauce card** (a bottom sheet on mobile, a modal on desktop) | Name, color, description, sizes, label image |
| **Dog** | A random idle every 3–8 s: blink, pant, ear scratch with the hind leg, tail wag, occasional yawn | Pet reaction: happy squint plus a fast tail wag (optional "boof" with sound on) | Stretch: once a bottle has spilled, the dog wanders over and licks the puddle |
| **Beige tower PC** | None (or a blinking power LED) | Floppy drive ejects a disk | – |
| **Outlet** | A random spark burst every 4–12 s | A big spark. The whole scene's lights flicker for ~600 ms (the lamp and monitor dim). | Debounced. Must respect reduced motion (§9). |
| **Keyboard / mouse** | Keyboard underglow cycles colors | Keys "type" (a few keys depress); mouse jiggles; the monitor cursor moves | Pure fun |
| **Sign** | – | – | Static; it's the H1 for accessibility |
| **Party flyer** *(optional)* | Corner flaps | Opens party info: "Hobby Party — come early, come hungry" | See Q6 |

**Interaction rules**
- Every interactive element is a real focusable control. Wrap each SVG group in `<a>` or give it `role="button"` + `tabindex="0"` + an `aria-label`, and handle Enter/Space.
- Hit areas are **at least 44×44 CSS px** on a 390-wide phone. Add invisible hit `<rect>`s where the art is small.
- Show a one-time hint on first load ("Tap a bottle. We dare you."), styled as a doormat on the carpet. It fades after the first interaction.
- Keep sound **off by default**, with a small speaker toggle in a corner.

## 9. Accessibility and performance

- `prefers-reduced-motion: reduce` → idle loops off, sparks become a static scorch mark, spills jump to their end state with no motion.
- The SVG gets `role="img"` with a `<title>` and `<desc>` for the scene as a whole. Interactive children are separately focusable, with labels.
- `boring.html`: a plain list of sauces, party info and contact info, linked from a small "boring version" link in a corner and from `<noscript>`.
- Overlays use `<dialog>`: Esc closes them, focus is trapped while open and restored on close.
- Animate only `transform` and `opacity`. No layout thrash.
- Pause idle loops when `document.hidden`.
- Budget: total JS < 60 KB gzipped (excluding an optional game), SVG < 150 KB. Lighthouse mobile performance ≥ 90 and accessibility ≥ 95.

## 10. Phases (commit at the end of each)

**Phase 0: Scaffold**
- `npm create vite@latest` (vanilla-ts), add Playwright, ESLint and Prettier.
- Write `CLAUDE.md` with the conventions from this doc.
- Add `npm run dev` (with `--host 0.0.0.0`), `npm run build`, `npm run preview` (with `--host 0.0.0.0`), `npm run shots`, `npm test`.
- ✅ Acceptance: the dev server is reachable from another device on the LAN.

**Phase 1: Static scene**
- Draw `room.svg` with all the layers in §6.2: full desktop room plus the safe column. Use `reference-preview.svg` as the style guide for the center.
- ✅ Acceptance: screenshots at 360×800, 390×844, 412×915, 768×1024 and 1440×900 all look intentional. Nothing important is cropped on phones; the room decor shows on desktop.

**Phase 2: Idle life**
- Dog idle scheduler, RGB, outlet sparks, monitor blink, wobble bottle, reduced-motion handling.
- ✅ Acceptance: no animation jank in the Chrome performance panel on a 4× CPU throttle.

**Phase 3: Bottle chaos**
- Tip, spill, knock-over chains for each desk bottle; debris landing on the carpet; reset.
- ✅ Acceptance: tapping every bottle in any order never leaves the scene broken, and reset restores everything.

**Phase 4: Content overlays**
- Sauce cards from `sauces.json`, the parody wiki page, the games placeholder, `boring.html`, keyboard access.
- ✅ Acceptance: the whole site can be used with only a keyboard. Axe (via Playwright) reports 0 serious issues.

**Phase 5: Polish and stretch**
- Sound toggle and SFX, the dog licking spilled sauce, a mini game in Hobby Games, the party flyer, OG image/meta tags, favicon (a tiny sauce bottle).

## 11. How the agent iterates

1. Run `npm run dev` in the background (via `nohup` or `tmux`) so the owner can watch from his phone at `http://<shrek-ip>:5173`.
2. After each meaningful change, run `npm run shots`. Playwright saves PNGs for each viewport in §10 Phase 1 to `tests/__shots__/`. **Open and look at them** before saying something works.
3. For interactions, the screenshot spec also captures before/after frames (e.g. tap `bottle-toad` → wait 1.5 s → screenshot).
4. Run `npm test` (the smoke test: no console errors; every interactive element can be focused and clicked).
5. Commit with a clear message after each phase, and push to the owner's repo if one is configured.
6. When the owner sends feedback from his phone ("the dog is too small", "make the spill bigger"), change only what was asked, re-shoot, and report back.

## 12. Hosting later

`npm run build` produces `dist/`, a plain static folder. Any of these works without code changes: Cloudflare Pages, Netlify, GitHub Pages, or Caddy/nginx on shrek itself (e.g. through a Cloudflare Tunnel, if he wants to self-host). Use relative asset paths (`base: './'` in `vite.config.ts`) so it works from a subfolder too.

To keep a production-like build running on shrek for testing: `npm run build && npm run preview` (port 4173). Or, optionally, a small `systemd` user service or Caddy serving `dist/`. Only set that up if the owner asks.

## 13. Open questions (use the default until the owner answers)

| # | Question | Default until answered |
|---|---|---|
| Q1 | Is "shrek" the Debian ThinkPad server? What's its hostname/IP, and where should the repo live? | Yes; `~/projects/hobby-hot-sauce-site` |
| Q2 | What is the site *for*: brand/fun page, party info, or actually selling sauce? If selling, through what (Shopify buy button, Square, Venmo, "DM me")? | Brand + info only; sauce cards say "Get some at the Hobby Party" |
| Q3 | What should the **Wikipedia** and **Hobby Games** halves open? (Parody wiki about the brand? The real Wikipedia hot sauce article? Is "Hobby Games" a real thing of yours, or should it be a mini game?) | **Answered:** the wiki half is the owner's Hobbypedia page (`hobbypedia-screen.png`). Hobby Games is still undecided: "insert coin" placeholder for now. |
| Q4 | Is the dog your dog? Breed, colors, name? | Generic golden/tan floppy-eared mutt, unnamed |
| Q5 | Sauce copy: a description and heat level for each sauce, prices if selling, label art files, real label colors? | `[OWNER TO PROVIDE]` placeholders and the colors in §7 |
| Q6 | Should the site promote the **Hobby Party** (date, location, RSVP)? | **Answered:** yes. Hobbypedia covers the 2026 Hobby Party (Dec 12, Glen Arm MD, potluck, QR sign-up). |
| Q7 | On the desk, should tapping a bottle *only* cause chaos, or also open that sauce's card afterwards? | Chaos only; the fridge bottles are the "shop" |
| Q8 | Sound effects: yes, no, or toggle? | Off by default, with a toggle |
| Q9 | A domain picked out? GitHub repo to push to? | None yet; local git only |
| Q11 | With the desk bottles gone, what should "Tap a bottle" do? The fridge photo shows store-bought sauces, not Hobby's own. | Tapping the fridge knocks a drawn Hobby bottle (one of the five) out onto the carpet, where it spills; tapping that bottle opens its sauce card. Revisit once real bottle photos exist. |
| Q10 | Anything real that should be in the room (actual deer/fish photos, a specific game on the monitor, inside jokes)? | Drawn placeholders |
