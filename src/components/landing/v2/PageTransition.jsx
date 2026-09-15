import React from 'react';
import { motion } from 'framer-motion';

/*
 * PageTransition — cinematic route change: each page fades + lifts in.
 * Enter-only on purpose. An exit-gated transition (AnimatePresence mode="wait")
 * makes the NEXT page's mount depend on the previous page's exit animation
 * completing; in any tab where animation frames are throttled the site then
 * changes URL but never changes page. Enter-only can never block navigation.
 * Finite tween (no infinite loop) so preview screenshots stay unblocked.
 */
const ease = [0.16, 1, 0.3, 1];

export default function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease }}
    >
      {children}
    </motion.div>
  );
}
