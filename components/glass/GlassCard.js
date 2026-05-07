'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export default function GlassCard({ children, className, variant = 'default', animate = true, ...props }) {
  const variants = {
    default: 'glass rounded-2xl p-6',
    strong: 'glass-strong rounded-2xl p-6',
    gold: 'glass-gold rounded-2xl p-6',
    sm: 'glass-sm rounded-xl p-4',
  };

  const cardClass = cn(variants[variant] || variants.default, className);

  if (!animate) {
    return (
      <div className={cardClass} {...props}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={cardClass}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
