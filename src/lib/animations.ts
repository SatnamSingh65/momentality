// ─── Shared Framer Motion animation constants ──────────────────────────────
// All animations on the site use these values so everything feels consistent.
// Import from here — never hardcode duration/ease inline.

import type { Transition, Variants } from "framer-motion";

/** The one easing curve used everywhere */
export const EASE = [0.4, 0, 0.2, 1] as const;

/** Base transition — scroll-in sections, FAQ open/close, card reveals */
export const TRANSITION: Transition = {
  duration: 0.5,
  ease: EASE,
};

/** Faster transition for small interactive elements (chevron rotate, border color) */
export const TRANSITION_FAST: Transition = {
  duration: 0.25,
  ease: EASE,
};

/** FadeInUp variants — used by the FadeInUp wrapper component */
export const fadeInUpVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

/** Accordion content variants — slide down on open, slide up on close */
export const accordionVariants: Variants = {
  hidden: { height: 0,      opacity: 0, y: -8 },
  visible: { height: "auto", opacity: 1, y: 0  },
};
