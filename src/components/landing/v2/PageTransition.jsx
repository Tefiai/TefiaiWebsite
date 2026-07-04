import React from 'react';
import { motion } from 'framer-motion';

/*
 * PageTransition — cinematic route change. Each page fades + lifts in and
 * dips out, giving the multi-page site a single continuous, filmic feel.
 * Finite tween (no infinite loop) so preview screenshots stay unblocked.
 */
const ease = [0.16, 1, 0.3, 1];

export default function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.55, ease }}
    >
      {children}
    </motion.div>
  );
}
