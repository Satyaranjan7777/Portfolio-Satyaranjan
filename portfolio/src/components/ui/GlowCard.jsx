import React from 'react';
import { motion } from 'framer-motion';
import { cardReveal } from '../../animations/variants';

/**
 * GlowCard — premium transparent glassmorphism card.
 * Uses hardware-accelerated transform layer and crystal-clear frosted glass styling.
 */
const GlowCard = ({ children, className = '', revealOnScroll = false }) => (
  <motion.div
    variants={revealOnScroll ? cardReveal : undefined}
    whileHover={{
      y: -4,
      boxShadow: '0 0 30px var(--theme-accent-glow), 0 20px 40px rgba(0,0,0,0.35)',
      transition: { duration: 0.25, ease: 'easeOut' },
    }}
    className={`
      rounded-2xl
      border border-white/10
      bg-white/[0.03]
      backdrop-blur-xl
      shadow-[0_8px_32px_rgba(0,0,0,0.25),inset_0_1px_1px_rgba(255,255,255,0.1)]
      hover:border-theme-primary/40
      hover:bg-white/[0.06]
      transition-all duration-300
      theme-transition
      transform-gpu
      ${className}
    `}
  >
    {children}
  </motion.div>
);

export default React.memo(GlowCard);
