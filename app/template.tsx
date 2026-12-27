'use client';

import { motion } from 'framer-motion';
import { ORGANIC_EASE } from '@/components/MotionPrimitives';

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.34, ease: ORGANIC_EASE }}
    >
      {children}
    </motion.div>
  );
}
