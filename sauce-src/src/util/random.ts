export function between(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

export function pick<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

/**
 * Calls fn at random intervals between minMs and maxMs. Skips while the tab is hidden (or
 * reduced motion is on, if honored). Returns a function that stops it.
 */
export function jittered(minMs: number, maxMs: number, fn: () => void): () => void {
  let timer = 0;
  const schedule = () => {
    timer = window.setTimeout(
      () => {
        if (!document.hidden && !prefersReducedMotion()) fn();
        schedule();
      },
      between(minMs, maxMs),
    );
  };
  schedule();
  return () => window.clearTimeout(timer);
}

// The owner's choice: play every animation even when the phone's "reduce motion" setting is on
// (people often turn it on to save battery). Set to true to honor the setting again; the CSS
// side would also need its @media (prefers-reduced-motion: reduce) rules back (see git history).
const HONOR_REDUCED_MOTION = false;
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
export function prefersReducedMotion(): boolean {
  return HONOR_REDUCED_MOTION && reducedMotionQuery.matches;
}

/**
 * element.animate(), except that with reduced motion it jumps straight to the last keyframe.
 * Always keeps the end state (fill: forwards).
 */
export function play(
  el: Element,
  keyframes: Keyframe[],
  options: KeyframeAnimationOptions,
): Animation {
  const opts: KeyframeAnimationOptions = { fill: 'forwards', ...options };
  if (prefersReducedMotion()) {
    opts.duration = 0;
    opts.delay = 0;
  }
  return el.animate(keyframes, opts);
}

/** Pause CSS idle loops while the tab is hidden (see .is-paused in scene.css). */
export function pauseWhenHidden(root: Element): void {
  const sync = () => root.classList.toggle('is-paused', document.hidden);
  document.addEventListener('visibilitychange', sync);
  sync();
}
