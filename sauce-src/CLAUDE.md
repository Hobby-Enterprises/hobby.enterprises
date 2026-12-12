# Hobby Hot Sauce site: notes for agents

The spec is `docs/HOBBY_SITE_PLAN.md`. Read it before changing the scene. Where it contradicts
itself, the newer "Direction (latest)" notes in §6.3 win (photo cut-outs; no desk bottles; PC left,
dog middle, fridge right).

## Goal

This folder (`sauce-src/`) is the source of the sauce site at the top of hobby.enterprises.
GitHub Actions builds and publishes it (`.github/workflows/pages.yml` at the repo root): change
files here and open a pull request; never edit or commit built files. Keep the site portable:

- No backend, no runtime env vars, no absolute paths. `base: './'` stays.
- No runtime dependencies without a reason in the commit message. JS < 60 KB gzipped.
- Nothing machine-specific in committed files. Machine-only Docker settings go in the git-ignored
  `compose.override.yaml`.

## Tooling

- Node 22+ or Docker (see README). TypeScript is pinned to 6.0 because typescript-eslint does not
  support TypeScript 7 yet.
- `@playwright/test` is pinned exactly; the `test` image tag in `compose.yaml` must match it.
- Tests run against the production build (`vite preview`).

## Conventions

- Scene: one SVG, `viewBox="0 0 1440 900"`, `preserveAspectRatio="xMidYMax slice"`. Everything
  clickable sits in the safe column x 520–920. Typed ids live in `src/scene/ids.ts`.
- Animate only `transform` and `opacity`. Respect `prefers-reduced-motion`. Pause when hidden.
- Interactive elements: real focusable controls, Enter/Space work, hit areas ≥ 44×44 CSS px.
- Overlays use `<dialog>`.
- Never invent sauce copy, heat levels or prices; show `[OWNER TO PROVIDE]`.

## Workflow

After a meaningful change: build, run the tests, take screenshots, and look at them before
calling it done. Commit at the end of each phase.
