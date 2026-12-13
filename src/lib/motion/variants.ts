import type { Transition, Variants } from 'motion/react';

/** Ease-out curve shared by every animation, so they all feel the same. */
export const EASE_OUT: Transition['ease'] = [0.22, 1, 0.36, 1];

export const DURATION = 0.4;

/** Small fade + rise, used for scroll reveals and list items. */
export const fadeUpWithDelay = (delay = 0): Variants => ({
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION, ease: EASE_OUT, delay },
  },
});

export const fadeUp = fadeUpWithDelay();

/** Parent variant that staggers its `fadeUp` children. */
export const stagger = (
  staggerChildren = 0.06,
  delayChildren = 0,
): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
});

/**
 * Enter/exit for items in a filtered or paginated grid. `delay` only applies
 * to the enter animation, so layout shifts of remaining items stay instant.
 */
export const gridItem = (delay = 0) =>
  ({
    initial: { opacity: 0, y: 12 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: EASE_OUT, delay },
    },
    exit: { opacity: 0, transition: { duration: 0.15 } },
    transition: { duration: 0.3, ease: EASE_OUT },
  }) as const;

/** Stagger step and cap for the first appearance of a grid. */
export const GRID_STAGGER = 0.05;
export const GRID_STAGGER_MAX_ITEMS = 6;

/** Viewport options for `whileInView`: trigger once, when 20% is visible. */
export const revealViewport = { once: true, amount: 0.2 } as const;
