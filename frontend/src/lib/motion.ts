import type { Transition } from 'framer-motion';

export const springs = {
  snappy: { type: 'spring', stiffness: 520, damping: 36, mass: 0.7 } satisfies Transition,
  heroAirship: { stiffness: 120, damping: 24, mass: 1.1 },
  posterReveal: { type: 'spring', stiffness: 280, damping: 30, mass: 0.9 } satisfies Transition,
  modalSheet: { type: 'spring', stiffness: 360, damping: 34, mass: 0.85 } satisfies Transition,
  introSlash: { type: 'spring', stiffness: 210, damping: 26, mass: 1.0 } satisfies Transition,
  cogFlywheel: { stiffness: 90, damping: 22, mass: 1.2 },
} as const;
