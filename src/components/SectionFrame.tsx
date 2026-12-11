import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface SectionRevealProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Smooth mobile-friendly section entrance animation respecting prefers-reduced-motion.
 */
export const SectionReveal: React.FC<SectionRevealProps> = ({
  id,
  children,
  className = '',
  delay = 0,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`px-4 py-10 relative ${className}`}
    >
      {children}
    </motion.section>
  );
};
