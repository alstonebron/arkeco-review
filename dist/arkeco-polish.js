/* Reserved extension point for ARK ECO-specific interaction polish.
   The baseline's extracted bundle remains the source of truth for navigation and motion.
   This module intentionally stays small: brand shell behavior belongs outside the vendor bundle. */

const root = document.documentElement;
const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)');

function syncReducedMotion() {
  root.classList.toggle('reduced-motion', prefersReduced.matches);
}

syncReducedMotion();
prefersReduced.addEventListener?.('change', syncReducedMotion);
