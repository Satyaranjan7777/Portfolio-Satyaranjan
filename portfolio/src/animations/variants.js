// ─── Reusable Framer Motion Variants ────────────────────────────────────────

/** Premium spring transition — stiffness ~120, damping ~20 */
export const springTransition = {
  type: 'spring',
  stiffness: 120,
  damping: 20,
  mass: 1,
};

export const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: springTransition,
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export const fadeInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: springTransition,
  },
};

export const fadeInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: springTransition,
  },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: springTransition,
  },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

export const staggerFast = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.02,
    },
  },
};

/** Card reveal — spring dynamic lift */
export const cardReveal = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: springTransition,
  },
};

/** Hover & tap effects */
export const hoverEffect = {
  scale: 1.025,
  y: -4,
  transition: { type: 'spring', stiffness: 300, damping: 15 },
};

export const hoverCard = {
  scale: 1.02,
  y: -5,
  transition: { type: 'spring', stiffness: 300, damping: 20 },
};

/** Viewport once configuration (triggers when 20% of section is visible) */
export const viewportOnce = { once: true, amount: 0.2 };
