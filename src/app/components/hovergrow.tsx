// components/HoverGrow.tsx
'use client';
import { motion } from 'framer-motion';

export default function HoverGrow({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.15 }}
      transition={{ type: 'tween', duration: 0.25, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
